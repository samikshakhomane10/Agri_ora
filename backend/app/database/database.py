from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, declarative_base
import urllib.parse
import sys

# MySQL Database URL
MYSQL_DATABASE_URL = "mysql+pymysql://root:Root@localhost/AgriOra"
SQLITE_DATABASE_URL = "sqlite:///./agriora.db"

# Ensure database exists (create if missing)
try:
    server_url = MYSQL_DATABASE_URL.rsplit("/", 1)[0] + "/"
    tmp_engine = create_engine(server_url, echo=False)
    db_name = MYSQL_DATABASE_URL.rsplit("/", 1)[1]
    with tmp_engine.connect() as conn:
        conn.execute(text(f"CREATE DATABASE IF NOT EXISTS `{db_name}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"))
    engine = create_engine(MYSQL_DATABASE_URL, echo=False, pool_pre_ping=True)
    with engine.connect() as conn:
        conn.execute(text("SELECT 1"))
    print("Successfully connected to MySQL database: AgriOra")
except Exception as e:
    print(f"Warning: MySQL connection failed ({e}). Falling back to SQLite database.", file=sys.stderr)
    engine = create_engine(SQLITE_DATABASE_URL, connect_args={"check_same_thread": False})

# Create Session
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base Class
Base = declarative_base()

def auto_migrate():
    try:
        with engine.connect() as conn:
            # Check users table columns
            res = conn.execute(text("SHOW COLUMNS FROM users"))
            user_cols = [row[0] for row in res.fetchall()]
            if "created_at" not in user_cols:
                conn.execute(text("ALTER TABLE users ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP"))
                conn.commit()
            if "updated_at" not in user_cols:
                conn.execute(text("ALTER TABLE users ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"))
                conn.commit()

            # Check cart table columns
            try:
                c_res = conn.execute(text("SHOW COLUMNS FROM cart"))
                cart_cols = [row[0] for row in c_res.fetchall()]
                if "user_id" not in cart_cols:
                    conn.execute(text("ALTER TABLE cart ADD COLUMN user_id INT"))
                    conn.commit()
                if "product_id" not in cart_cols:
                    conn.execute(text("ALTER TABLE cart ADD COLUMN product_id INT"))
                    conn.commit()
                if "created_at" not in cart_cols:
                    conn.execute(text("ALTER TABLE cart ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP"))
                    conn.commit()
            except Exception:
                pass

            # Check orders table columns
            try:
                o_res = conn.execute(text("SHOW COLUMNS FROM orders"))
                orders_cols = [row[0] for row in o_res.fetchall()]
                if "total_amount" not in orders_cols:
                    conn.execute(text("DROP TABLE IF EXISTS order_items"))
                    conn.execute(text("DROP TABLE IF EXISTS orders"))
                    conn.commit()
            except Exception:
                pass
    except Exception as e:
        print("Auto-migration notice:", e)

auto_migrate()


# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()