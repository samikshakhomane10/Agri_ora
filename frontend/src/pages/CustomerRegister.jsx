import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerCustomer } from "../services/api";
import "./CustomerRegister.css";

function CustomerRegister({ language = "en" }) {
  const navigate = useNavigate();

  const text = {
    en: {
      title: "🛒 Customer Registration",
      subtitle: "Join AgriOra to buy fresh produce directly from local farmers at best prices.",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      phoneLabel: "Phone Number",
      passwordLabel: "Password",
      confirmPasswordLabel: "Confirm Password",
      registerBtn: "Register Account",
      registering: "Registering...",
      alreadyAccount: "Already have an account?",
      loginLink: "Login here",
      feature1: "Fresh Produce",
      feature2: "Direct from Farmers",
      feature3: "Best Quality",
      feature4: "Fast Delivery",
      errNameRequired: "Full Name is required",
      errInvalidEmail: "Please enter a valid email address",
      errInvalidPhone: "Please enter a valid 10-digit phone number",
      errShortPassword: "Password must be at least 8 characters long",
      errPasswordMismatch: "Passwords do not match",
      successMsg: "Registration successful! Redirecting to login...",
    },
    hi: {
      title: "🛒 ग्राहक पंजीकरण",
      subtitle: "सर्वोत्तम कीमतों पर स्थानीय किसानों से सीधे ताज़ी उपज खरीदने के लिए AgriOra में शामिल हों।",
      nameLabel: "पूरा नाम",
      emailLabel: "ईमेल पता",
      phoneLabel: "फोन नंबर",
      passwordLabel: "पासवर्ड",
      confirmPasswordLabel: "पासवर्ड की पुष्टि करें",
      registerBtn: "खाता पंजीकृत करें",
      registering: "पंजीकरण हो रहा है...",
      alreadyAccount: "क्या आपका पहले से एक खाता है?",
      loginLink: "यहाँ लॉगिन करें",
      feature1: "ताजा उत्पाद",
      feature2: "सीधे किसानों से",
      feature3: "सर्वोत्तम गुणवत्ता",
      feature4: "तेज़ डिलीवरी",
      errNameRequired: "पूरा नाम आवश्यक है",
      errInvalidEmail: "कृपया एक मान्य ईमेल पता दर्ज करें",
      errInvalidPhone: "कृपया 10-अंकों का वैध फोन नंबर दर्ज करें",
      errShortPassword: "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए",
      errPasswordMismatch: "पासवर्ड मेल नहीं खाते",
      successMsg: "पंजीकरण सफल! लॉगिन पर पुनर्निर्देशित किया जा रहा है...",
    },
    mr: {
      title: "🛒 ग्राहक नोंदणी",
      subtitle: "उत्तम दरात स्थानिक शेतकर्‍यांकडून थेट ताजी उत्पादने खरेदी करण्यासाठी AgriOra मध्ये सामील व्हा.",
      nameLabel: "पूर्ण नाव",
      emailLabel: "ईमेल पत्ता",
      phoneLabel: "फोन नंबर",
      passwordLabel: "पासवर्ड",
      confirmPasswordLabel: "पासवर्डची खात्री करा",
      registerBtn: "खाते नोंदवा",
      registering: "नोंदणी होत आहे...",
      alreadyAccount: "आधीच खाते आहे का?",
      loginLink: "येथे लॉगिन करा",
      feature1: "ताजी उत्पादने",
      feature2: "थेट शेतकाऱ्यांकडून",
      feature3: "सर्वोत्तम दर्जा",
      feature4: "जलद डिलिव्हरी",
      errNameRequired: "पूर्ण नाव आवश्यक आहे",
      errInvalidEmail: "कृपया वैध ईमेल पत्ता प्रविष्ट करा",
      errInvalidPhone: "कृपया १० अंकी वैध फोन नंबर प्रविष्ट करा",
      errShortPassword: "पासवर्ड किमान ८ अक्षरांचा असणे आवश्यक आहे",
      errPasswordMismatch: "पासवर्ड जुळत नाहीत",
      successMsg: "नोंदणी यशस्वी! लॉगिनकडे पाठवले जात आहे...",
    },
  };

  const t = text[language] || text.en;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    password: false,
    confirmPassword: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Validation functions
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
  };

  const validatePhone = (phone) => {
    const cleanPhone = phone.replace(/\D/g, "");
    return cleanPhone.length === 10;
  };

  // Compute inline errors
  const getErrors = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = t.errNameRequired;
    }
    if (!formData.email.trim() || !validateEmail(formData.email)) {
      errors.email = t.errInvalidEmail;
    }
    if (!formData.phone.trim() || !validatePhone(formData.phone)) {
      errors.phone = t.errInvalidPhone;
    }
    if (!formData.password || formData.password.length < 8) {
      errors.password = t.errShortPassword;
    }
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = t.errPasswordMismatch;
    }
    return errors;
  };

  const errors = getErrors();
  const isFormValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setServerError("");
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setSuccessMessage("");

    // Mark all as touched
    setTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
    });

    if (!isFormValid) {
      return;
    }

    setLoading(true);

    try {
      const response = await registerCustomer({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password.trim(),
      });

      if (response.data && response.data.success) {
        setSuccessMessage(response.data.message || t.successMsg);
        setTimeout(() => {
          navigate("/customer-login", {
            state: { message: "Account created successfully! Please login." },
          });
        }, 1800);
      } else {
        setServerError(response.data?.message || "Registration failed.");
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.detail ||
        "Registration failed. Please check your network connection.";
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-register-page">
      <div className="customer-image">
        <div className="overlay">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>

          <div className="feature-grid">
            <div>{t.feature1}</div>
            <div>{t.feature2}</div>
            <div>{t.feature3}</div>
            <div>{t.feature4}</div>
          </div>
        </div>
      </div>

      <div className="customer-register-box">
        <h2>{t.title}</h2>

        {serverError && <div className="error-message">{serverError}</div>}
        {successMessage && <div className="success-message">{successMessage}</div>}

        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder={t.nameLabel}
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              className={touched.name && errors.name ? "input-error" : ""}
            />
            {touched.name && errors.name && (
              <span className="field-error">{errors.name}</span>
            )}
          </div>

          {/* Email Address */}
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder={t.emailLabel}
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              className={touched.email && errors.email ? "input-error" : ""}
            />
            {touched.email && errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>

          {/* Phone Number */}
          <div className="form-group">
            <input
              type="tel"
              name="phone"
              placeholder={t.phoneLabel}
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              className={touched.phone && errors.phone ? "input-error" : ""}
            />
            {touched.phone && errors.phone && (
              <span className="field-error">{errors.phone}</span>
            )}
          </div>

          {/* Password */}
          <div className="form-group password-group">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder={t.passwordLabel}
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              className={touched.password && errors.password ? "input-error" : ""}
            />
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowPassword((prev) => !prev)}
              tabIndex={-1}
            >
              {showPassword ? "👁️" : "🙈"}
            </button>
            {touched.password && errors.password && (
              <span className="field-error">{errors.password}</span>
            )}
          </div>

          {/* Confirm Password */}
          <div className="form-group password-group">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder={t.confirmPasswordLabel}
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              className={
                touched.confirmPassword && errors.confirmPassword
                  ? "input-error"
                  : ""
              }
            />
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              tabIndex={-1}
            >
              {showConfirmPassword ? "👁️" : "🙈"}
            </button>
            {touched.confirmPassword && errors.confirmPassword && (
              <span className="field-error">{errors.confirmPassword}</span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isFormValid || loading}
            className="register-btn"
          >
            {loading ? t.registering : t.registerBtn}
          </button>
        </form>

        {/* Already have an account link */}
        <div className="login-link-container">
          <span>{t.alreadyAccount} </span>
          <Link to="/customer-login" className="login-link">
            {t.loginLink}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CustomerRegister;
