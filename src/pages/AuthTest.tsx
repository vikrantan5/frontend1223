import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState } from "../reducer";
import { logout } from "../slices/authSlice";
import { handleAuthAction } from "../services/operation/auth";
import {
  GENDER_VALUES,
  MENTOR_EXPERTISE_VALUES,
  MODEL_CATEGORIES_VALUES,
  GENDER_OPTIONS,
  MENTOR_EXPERTISE,
  MODEL_CATEGORIES,
} from "../constants/auth.constants";

// ==============================
// 🧪 AuthTest Component
// ==============================
const AuthTest = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get auth state from Redux
  const { loading, token, user, error } = useSelector(
    (state: RootState) => state.auth
  );

  // Active tab state
  const [activeRole, setActiveRole] = useState<"customer" | "designer" | "mentor" | "model">("customer");
  const [activeTab, setActiveTab] = useState<"signup" | "login">("signup");

  // Track last signup credentials for easy login testing
  const [lastSignupCredentials, setLastSignupCredentials] = useState<{
    email: string;
    password: string;
  } | null>(null);

  // Form states for each role
  const [customerSignupForm, setCustomerSignupForm] = useState({
    fullName: "",
    email: "",
    mobileNo: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: GENDER_OPTIONS.MALE as string,
    country: "India",
  });

  const [customerLoginForm, setCustomerLoginForm] = useState({
    email: "",
    password: "",
  });

  const [designerSignupForm, setDesignerSignupForm] = useState({
    fullName: "",
    email: "",
    mobileNo: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: GENDER_OPTIONS.FEMALE as string,
    country: "India",
    portfolio: ["", "", "", "", ""],
  });

  const [designerLoginForm, setDesignerLoginForm] = useState({
    email: "",
    password: "",
  });

  const [mentorSignupForm, setMentorSignupForm] = useState({
    fullName: "",
    email: "",
    mobileNo: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: GENDER_OPTIONS.MALE as string,
    country: "India",
    bio: "",
    expertise: [] as string[], // Array of enum values
    invitationCode: "",
    portfolio: ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
  });

  const [mentorLoginForm, setMentorLoginForm] = useState({
    email: "",
    password: "",
  });

  const [modelSignupForm, setModelSignupForm] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    portfolio: ["", "", ""],
    bodyMeasurements: {
      height: "", 
      weight: "", 
      bust: "", 
      waist: "",  
      hips: "",   
    },
    categories: [] as string[], // Array of enum values
    experience: "",
  });

  const [modelLoginForm, setModelLoginForm] = useState({
    email: "",
    password: "",
  });

  // Log state changes for debugging
  useEffect(() => {
    console.log("[AUTH TEST] State Updated:", {
      loading,
      hasToken: !!token,
      token: token?.substring(0, 20) + "...",
      user,
      error,
    });
  }, [loading, token, user, error]);

  // ==============================
  // 🎬 Handler Functions
  // ==============================
  const handleLogout = () => {
    dispatch(logout());
    console.log("[AUTH TEST] User logged out");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let formData: any;
    
    if (activeTab === "signup") {
      switch (activeRole) {
        case "customer":
          formData = customerSignupForm;
          // Capture credentials for easy login testing
          setLastSignupCredentials({
            email: customerSignupForm.email,
            password: customerSignupForm.password,
          });
          break;
        case "designer":
          formData = { ...designerSignupForm, portfolio: designerSignupForm.portfolio.filter(url => url.trim()) };
          setLastSignupCredentials({
            email: designerSignupForm.email,
            password: designerSignupForm.password,
          });
          break;
        case "mentor":
          formData = { ...mentorSignupForm, portfolio: mentorSignupForm.portfolio.filter(url => url.trim()) };
          setLastSignupCredentials({
            email: mentorSignupForm.email,
            password: mentorSignupForm.password,
          });
          break;
        case "model":
          formData = { 
            ...modelSignupForm, 
            portfolio: modelSignupForm.portfolio.filter(url => url.trim()), 
            categories: modelSignupForm.categories.filter(cat => cat.trim()),
            // Convert bodyMeasurements strings to numbers
            bodyMeasurements: {
              height: Number(modelSignupForm.bodyMeasurements.height),
              weight: Number(modelSignupForm.bodyMeasurements.weight),
              bust: Number(modelSignupForm.bodyMeasurements.bust),
              waist: Number(modelSignupForm.bodyMeasurements.waist),
              hips: Number(modelSignupForm.bodyMeasurements.hips),
            }
          };
          setLastSignupCredentials({
            email: modelSignupForm.email,
            password: modelSignupForm.password,
          });
          break;
      }
    } else {
      switch (activeRole) {
        case "customer":
          formData = customerLoginForm;
          break;
        case "designer":
          formData = designerLoginForm;
          break;
        case "mentor":
          formData = mentorLoginForm;
          break;
        case "model":
          formData = modelLoginForm;
          break;
      }
    }
    
    console.log(`[AUTH TEST] Submitting ${activeRole} ${activeTab}`, formData);
    dispatch(handleAuthAction(activeRole, activeTab, formData, navigate) as any);
  };

  // Copy last signup credentials to login form
  const copySignupToLogin = () => {
    if (!lastSignupCredentials) {
      alert("Please create an account first by submitting the signup form!");
      return;
    }

    switch (activeRole) {
      case "customer":
        setCustomerLoginForm({ ...lastSignupCredentials });
        break;
      case "designer":
        setDesignerLoginForm({ ...lastSignupCredentials });
        break;
      case "mentor":
        setMentorLoginForm({ ...lastSignupCredentials });
        break;
      case "model":
        setModelLoginForm({ ...lastSignupCredentials });
        break;
    }
    
    console.log("[AUTH TEST] Copied signup credentials to login form:", lastSignupCredentials);
  };
  // Common input styles
  const inputStyle = {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "14px",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold" as const,
    fontSize: "13px",
  };

  // ==============================
  // 🎨 Render Forms
  // ==============================
  const renderCustomerSignupForm = () => (
    <>
      <div>
        <label style={labelStyle}>Full Name *</label>
        <input
          type="text"
          style={inputStyle}
          value={customerSignupForm.fullName}
          onChange={(e) => setCustomerSignupForm({ ...customerSignupForm, fullName: e.target.value })}
          placeholder="John Doe"
        />
      </div>
      <div>
        <label style={labelStyle}>Email *</label>
        <input
          type="email"
          style={inputStyle}
          value={customerSignupForm.email}
          onChange={(e) => setCustomerSignupForm({ ...customerSignupForm, email: e.target.value })}
          placeholder="john@example.com"
        />
      </div>
      <div>
        <label style={labelStyle}>Mobile No *</label>
        <input
          type="text"
          style={inputStyle}
          value={customerSignupForm.mobileNo}
          onChange={(e) => setCustomerSignupForm({ ...customerSignupForm, mobileNo: e.target.value })}
          placeholder="9876543210"
        />
      </div>
      <div>
        <label style={labelStyle}>Username *</label>
        <input
          type="text"
          style={inputStyle}
          value={customerSignupForm.username}
          onChange={(e) => setCustomerSignupForm({ ...customerSignupForm, username: e.target.value })}
          placeholder="johndoe"
        />
      </div>
      <div>
        <label style={labelStyle}>Gender *</label>
        <select
          style={inputStyle}
          value={customerSignupForm.gender}
          onChange={(e) => setCustomerSignupForm({ ...customerSignupForm, gender: e.target.value })}
        >
          {GENDER_VALUES.map((gender) => (
            <option key={gender} value={gender}>
              {gender}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label style={labelStyle}>Country *</label>
        <input
          type="text"
          style={inputStyle}
          value={customerSignupForm.country}
          onChange={(e) => setCustomerSignupForm({ ...customerSignupForm, country: e.target.value })}
          placeholder="India"
        />
      </div>
      <div>
        <label style={labelStyle}>Password *</label>
        <input
          type="password"
          style={inputStyle}
          value={customerSignupForm.password}
          onChange={(e) => setCustomerSignupForm({ ...customerSignupForm, password: e.target.value })}
          placeholder="••••••••"
        />
      </div>
      <div>
        <label style={labelStyle}>Confirm Password *</label>
        <input
          type="password"
          style={inputStyle}
          value={customerSignupForm.confirmPassword}
          onChange={(e) => setCustomerSignupForm({ ...customerSignupForm, confirmPassword: e.target.value })}
          placeholder="••••••••"
        />
      </div>
    </>
  );

  const renderLoginForm = (formData: any, setFormData: any) => (
    <>
      <div>
        <label style={labelStyle}>Email *</label>
        <input
          type="email"
          style={inputStyle}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label style={labelStyle}>Password *</label>
        <input
          type="password"
          style={inputStyle}
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          placeholder="••••••••"
        />
      </div>
    </>
  );

  const renderDesignerSignupForm = () => (
    <>
      <div>
        <label style={labelStyle}>Full Name *</label>
        <input type="text" style={inputStyle} value={designerSignupForm.fullName} onChange={(e) => setDesignerSignupForm({ ...designerSignupForm, fullName: e.target.value })} placeholder="Jane Designer" />
      </div>
      <div>
        <label style={labelStyle}>Email *</label>
        <input type="email" style={inputStyle} value={designerSignupForm.email} onChange={(e) => setDesignerSignupForm({ ...designerSignupForm, email: e.target.value })} placeholder="jane@designer.com" />
      </div>
      <div>
        <label style={labelStyle}>Mobile No *</label>
        <input type="text" style={inputStyle} value={designerSignupForm.mobileNo} onChange={(e) => setDesignerSignupForm({ ...designerSignupForm, mobileNo: e.target.value })} placeholder="9876543210" />
      </div>
      <div>
        <label style={labelStyle}>Username *</label>
        <input type="text" style={inputStyle} value={designerSignupForm.username} onChange={(e) => setDesignerSignupForm({ ...designerSignupForm, username: e.target.value })} placeholder="janedesigner" />
      </div>
      <div>
        <label style={labelStyle}>Gender *</label>
        <select style={inputStyle} value={designerSignupForm.gender} onChange={(e) => setDesignerSignupForm({ ...designerSignupForm, gender: e.target.value })}>
          {GENDER_VALUES.map((gender) => (
            <option key={gender} value={gender}>
              {gender}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label style={labelStyle}>Country *</label>
        <input type="text" style={inputStyle} value={designerSignupForm.country} onChange={(e) => setDesignerSignupForm({ ...designerSignupForm, country: e.target.value })} placeholder="India" />
      </div>
      <div>
        <label style={labelStyle}>Portfolio URLs (5-15 required) *</label>
        {designerSignupForm.portfolio.map((url, index) => (
          <input
            key={index}
            type="url"
            style={inputStyle}
            value={url}
            onChange={(e) => {
              const newPortfolio = [...designerSignupForm.portfolio];
              newPortfolio[index] = e.target.value;
              setDesignerSignupForm({ ...designerSignupForm, portfolio: newPortfolio });
            }}
            placeholder={`Portfolio URL ${index + 1}`}
          />
        ))}
        <button
          type="button"
          onClick={() => setDesignerSignupForm({ ...designerSignupForm, portfolio: [...designerSignupForm.portfolio, ""] })}
          style={{ padding: "5px 10px", fontSize: "12px", marginBottom: "10px" }}
        >
          + Add More
        </button>
      </div>
      <div>
        <label style={labelStyle}>Password *</label>
        <input type="password" style={inputStyle} value={designerSignupForm.password} onChange={(e) => setDesignerSignupForm({ ...designerSignupForm, password: e.target.value })} placeholder="••••••••" />
      </div>
      <div>
        <label style={labelStyle}>Confirm Password *</label>
        <input type="password" style={inputStyle} value={designerSignupForm.confirmPassword} onChange={(e) => setDesignerSignupForm({ ...designerSignupForm, confirmPassword: e.target.value })} placeholder="••••••••" />
      </div>
    </>
  );

  const renderMentorSignupForm = () => (
    <>
      <div>
        <label style={labelStyle}>Full Name *</label>
        <input type="text" style={inputStyle} value={mentorSignupForm.fullName} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, fullName: e.target.value })} placeholder="Dr. Sarah Mentor" />
      </div>
      <div>
        <label style={labelStyle}>Email *</label>
        <input type="email" style={inputStyle} value={mentorSignupForm.email} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, email: e.target.value })} placeholder="sarah@mentor.com" />
      </div>
      <div>
        <label style={labelStyle}>Mobile No *</label>
        <input type="text" style={inputStyle} value={mentorSignupForm.mobileNo} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, mobileNo: e.target.value })} placeholder="9876543210" />
      </div>
      <div>
        <label style={labelStyle}>Username *</label>
        <input type="text" style={inputStyle} value={mentorSignupForm.username} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, username: e.target.value })} placeholder="sarahmentor" />
      </div>
      <div>
        <label style={labelStyle}>Gender *</label>
        <select style={inputStyle} value={mentorSignupForm.gender} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, gender: e.target.value })}>
          {GENDER_VALUES.map((gender) => (
            <option key={gender} value={gender}>
              {gender}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label style={labelStyle}>Country *</label>
        <input type="text" style={inputStyle} value={mentorSignupForm.country} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, country: e.target.value })} placeholder="India" />
      </div>
      <div>
        <label style={labelStyle}>Bio *</label>
        <textarea style={{ ...inputStyle, minHeight: "60px" }} value={mentorSignupForm.bio} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, bio: e.target.value })} placeholder="Your professional bio..." />
      </div>
      <div>
        <label style={labelStyle}>Expertise * (Select one or more)</label>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "5px" }}>
          {MENTOR_EXPERTISE_VALUES.map((option) => (
            <label key={option} style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={mentorSignupForm.expertise.includes(option)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setMentorSignupForm({ ...mentorSignupForm, expertise: [...mentorSignupForm.expertise, option] });
                  } else {
                    setMentorSignupForm({ ...mentorSignupForm, expertise: mentorSignupForm.expertise.filter((exp) => exp !== option) });
                  }
                }}
                style={{ cursor: "pointer" }}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label style={labelStyle}>Invitation Code *</label>
        <input type="text" style={inputStyle} value={mentorSignupForm.invitationCode} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, invitationCode: e.target.value })} placeholder="INV123456" />
      </div>
      <div>
        <label style={labelStyle}>Portfolio URLs (Minimum 15 required) *</label>
        {mentorSignupForm.portfolio.map((url, index) => (
          <input
            key={index}
            type="url"
            style={inputStyle}
            value={url}
            onChange={(e) => {
              const newPortfolio = [...mentorSignupForm.portfolio];
              newPortfolio[index] = e.target.value;
              setMentorSignupForm({ ...mentorSignupForm, portfolio: newPortfolio });
            }}
            placeholder={`Portfolio URL ${index + 1}`}
          />
        ))}
        <button
          type="button"
          onClick={() => setMentorSignupForm({ ...mentorSignupForm, portfolio: [...mentorSignupForm.portfolio, ""] })}
          style={{ padding: "5px 10px", fontSize: "12px", marginBottom: "10px" }}
        >
          + Add More
        </button>
      </div>
      <div>
        <label style={labelStyle}>Password *</label>
        <input type="password" style={inputStyle} value={mentorSignupForm.password} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, password: e.target.value })} placeholder="••••••••" />
      </div>
      <div>
        <label style={labelStyle}>Confirm Password *</label>
        <input type="password" style={inputStyle} value={mentorSignupForm.confirmPassword} onChange={(e) => setMentorSignupForm({ ...mentorSignupForm, confirmPassword: e.target.value })} placeholder="••••••••" />
      </div>
    </>
  );

  const renderModelSignupForm = () => (
    <>
      <div>
        <label style={labelStyle}>Full Name *</label>
        <input type="text" style={inputStyle} value={modelSignupForm.fullName} onChange={(e) => setModelSignupForm({ ...modelSignupForm, fullName: e.target.value })} placeholder="Alex Model" />
      </div>
      <div>
        <label style={labelStyle}>Username *</label>
        <input type="text" style={inputStyle} value={modelSignupForm.username} onChange={(e) => setModelSignupForm({ ...modelSignupForm, username: e.target.value })} placeholder="alexmodel" />
      </div>
      <div>
        <label style={labelStyle}>Email *</label>
        <input type="email" style={inputStyle} value={modelSignupForm.email} onChange={(e) => setModelSignupForm({ ...modelSignupForm, email: e.target.value })} placeholder="alex@model.com" />
      </div>
      <div>
        <label style={labelStyle}>Phone Number *</label>
        <input type="text" style={inputStyle} value={modelSignupForm.phoneNumber} onChange={(e) => setModelSignupForm({ ...modelSignupForm, phoneNumber: e.target.value })} placeholder="9876543210" />
      </div>
      <div>
        <label style={labelStyle}>Body Measurements * (in cm/kg)</label>
        <input type="number" style={inputStyle} value={modelSignupForm.bodyMeasurements.height} onChange={(e) => setModelSignupForm({ ...modelSignupForm, bodyMeasurements: { ...modelSignupForm.bodyMeasurements, height: e.target.value } })} placeholder="Height in cm (e.g., 178)" />
        <input type="number" style={inputStyle} value={modelSignupForm.bodyMeasurements.weight} onChange={(e) => setModelSignupForm({ ...modelSignupForm, bodyMeasurements: { ...modelSignupForm.bodyMeasurements, weight: e.target.value } })} placeholder="Weight in kg (e.g., 70)" />
        <input type="number" style={inputStyle} value={modelSignupForm.bodyMeasurements.bust} onChange={(e) => setModelSignupForm({ ...modelSignupForm, bodyMeasurements: { ...modelSignupForm.bodyMeasurements, bust: e.target.value } })} placeholder="Bust in cm (e.g., 97)" />
        <input type="number" style={inputStyle} value={modelSignupForm.bodyMeasurements.waist} onChange={(e) => setModelSignupForm({ ...modelSignupForm, bodyMeasurements: { ...modelSignupForm.bodyMeasurements, waist: e.target.value } })} placeholder="Waist in cm (e.g., 76)" />
        <input type="number" style={inputStyle} value={modelSignupForm.bodyMeasurements.hips} onChange={(e) => setModelSignupForm({ ...modelSignupForm, bodyMeasurements: { ...modelSignupForm.bodyMeasurements, hips: e.target.value } })} placeholder="Hips in cm (e.g., 91)" />
      </div>
      <div>
        <label style={labelStyle}>Categories * (Select one or more)</label>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "5px" }}>
          {MODEL_CATEGORIES_VALUES.map((option) => (
            <label key={option} style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={modelSignupForm.categories.includes(option)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setModelSignupForm({ ...modelSignupForm, categories: [...modelSignupForm.categories.filter(c => c.trim()), option] });
                  } else {
                    setModelSignupForm({ ...modelSignupForm, categories: modelSignupForm.categories.filter((cat) => cat !== option) });
                  }
                }}
                style={{ cursor: "pointer" }}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label style={labelStyle}>Portfolio URLs *</label>
        {modelSignupForm.portfolio.map((url, index) => (
          <input
            key={index}
            type="url"
            style={inputStyle}
            value={url}
            onChange={(e) => {
              const newPortfolio = [...modelSignupForm.portfolio];
              newPortfolio[index] = e.target.value;
              setModelSignupForm({ ...modelSignupForm, portfolio: newPortfolio });
            }}
            placeholder={`Portfolio URL ${index + 1}`}
          />
        ))}
        <button
          type="button"
          onClick={() => setModelSignupForm({ ...modelSignupForm, portfolio: [...modelSignupForm.portfolio, ""] })}
          style={{ padding: "5px 10px", fontSize: "12px", marginBottom: "10px" }}
        >
          + Add More
        </button>
      </div>
      <div>
        <label style={labelStyle}>Experience *</label>
        <textarea style={{ ...inputStyle, minHeight: "60px" }} value={modelSignupForm.experience} onChange={(e) => setModelSignupForm({ ...modelSignupForm, experience: e.target.value })} placeholder="Your modeling experience..." />
      </div>
      <div>
        <label style={labelStyle}>Password *</label>
        <input type="password" style={inputStyle} value={modelSignupForm.password} onChange={(e) => setModelSignupForm({ ...modelSignupForm, password: e.target.value })} placeholder="••••••••" />
      </div>
      <div>
        <label style={labelStyle}>Confirm Password *</label>
        <input type="password" style={inputStyle} value={modelSignupForm.confirmPassword} onChange={(e) => setModelSignupForm({ ...modelSignupForm, confirmPassword: e.target.value })} placeholder="••••••••" />
      </div>
    </>
  );

  // ==============================
  // 🎨 Main Render
  // ==============================
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>🧪 Authentication Testing Dashboard</h1>

      {/* ==============================
          Redux State Display
          ============================== */}
      <div style={{ background: "#f5f5f5", padding: "20px", marginBottom: "30px", borderRadius: "8px" }}>
        <h2 style={{ marginTop: 0 }}>📊 Redux State</h2>
        <div style={{ fontSize: "14px" }}>
          <p><strong>Loading:</strong> <span style={{ color: loading ? "orange" : "green" }}>{loading ? "TRUE" : "FALSE"}</span></p>
          <p><strong>Token:</strong> <span style={{ color: token ? "green" : "red" }}>{token ? `${token.substring(0, 30)}...` : "NULL"}</span></p>
          <p><strong>User:</strong> {user ? <pre style={{ background: "#fff", padding: "10px", borderRadius: "4px", overflow: "auto" }}>{JSON.stringify(user, null, 2)}</pre> : <span style={{ color: "red" }}>NULL</span>}</p>
          <p><strong>Error:</strong> <span style={{ color: error ? "red" : "green" }}>{error || "NONE"}</span></p>
        </div>
        {user && token && (
          <button onClick={handleLogout} style={{ background: "#ff4444", color: "white", padding: "10px 20px", border: "none", borderRadius: "4px", cursor: "pointer", marginTop: "10px" }}>
            🚪 Logout
          </button>
        )}
      </div>

      {/* ==============================
          Important Warning Banner
          ============================== */}
      {!user && !token && activeTab === "login" && !lastSignupCredentials && (
        <div style={{ 
          background: "#fff3cd", 
          border: "2px solid #ffc107", 
          borderRadius: "8px", 
          padding: "15px", 
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <span style={{ fontSize: "24px" }}>⚠️</span>
          <div>
            <strong>Login Tip:</strong> If you get "Invalid credentials" or "User not found", make sure you've created an account first!
            <br />
            <span style={{ fontSize: "13px", color: "#856404" }}>
              1. Switch to <strong>Signup</strong> tab → Fill Sample Data → Submit<br />
              2. Then come back to <strong>Login</strong> tab → Click "Use Last Signup Email & Password"
            </span>
          </div>
        </div>
      )}

      {/* ==============================
          Auth Form Section
          ============================== */}
      {!user && !token && (
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: "8px", overflow: "hidden" }}>
          {/* Role Tabs */}
          <div style={{ display: "flex", borderBottom: "2px solid #ddd", background: "#f9f9f9" }}>
            {["customer", "designer", "mentor", "model"].map((role) => (
              <button
                key={role}
                onClick={() => setActiveRole(role as any)}
                style={{
                  flex: 1,
                  padding: "15px",
                  border: "none",
                  background: activeRole === role ? "#4CAF50" : "transparent",
                  color: activeRole === role ? "white" : "#333",
                  cursor: "pointer",
                  fontWeight: activeRole === role ? "bold" : "normal",
                  fontSize: "14px",
                  textTransform: "capitalize",
                }}
              >
                {role === "customer" && "👤 "}
                {role === "designer" && "🎨 "}
                {role === "mentor" && "👨‍🏫 "}
                {role === "model" && "📸 "}
                {role}
              </button>
            ))}
          </div>

          {/* Signup/Login Tabs */}
          <div style={{ display: "flex", borderBottom: "1px solid #ddd", background: "#f0f0f0" }}>
            <button
              onClick={() => setActiveTab("signup")}
              style={{
                flex: 1,
                padding: "12px",
                border: "none",
                background: activeTab === "signup" ? "#2196F3" : "transparent",
                color: activeTab === "signup" ? "white" : "#666",
                cursor: "pointer",
                fontWeight: activeTab === "signup" ? "bold" : "normal",
              }}
            >
              📝 Sign Up
            </button>
            <button
              onClick={() => setActiveTab("login")}
              style={{
                flex: 1,
                padding: "12px",
                border: "none",
                background: activeTab === "login" ? "#2196F3" : "transparent",
                color: activeTab === "login" ? "white" : "#666",
                cursor: "pointer",
                fontWeight: activeTab === "login" ? "bold" : "normal",
              }}
            >
              🔑 Login
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
            {/* Copy Signup Credentials button - only show on login tab */}
            {activeTab === "login" && lastSignupCredentials && (
              <button
                type="button"
                onClick={copySignupToLogin}
                style={{
                  background: "#2196F3",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  marginBottom: "15px",
                  width: "100%",
                }}
              >
                📋 Use Last Signup Email & Password
              </button>
            )}

            {/* Render appropriate form based on role and tab */}
            {activeTab === "signup" && (
              <>
                {activeRole === "customer" && renderCustomerSignupForm()}
                {activeRole === "designer" && renderDesignerSignupForm()}
                {activeRole === "mentor" && renderMentorSignupForm()}
                {activeRole === "model" && renderModelSignupForm()}
              </>
            )}

            {activeTab === "login" && (
              <>
                {activeRole === "customer" && renderLoginForm(customerLoginForm, setCustomerLoginForm)}
                {activeRole === "designer" && renderLoginForm(designerLoginForm, setDesignerLoginForm)}
                {activeRole === "mentor" && renderLoginForm(mentorLoginForm, setMentorLoginForm)}
                {activeRole === "model" && renderLoginForm(modelLoginForm, setModelLoginForm)}
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "#ccc" : "#4CAF50",
                color: "white",
                padding: "12px 20px",
                border: "none",
                borderRadius: "4px",
                cursor: loading ? "not-allowed" : "pointer",
                width: "100%",
                fontSize: "16px",
                fontWeight: "bold",
                marginTop: "10px",
              }}
            >
              {loading ? "⏳ Processing..." : `${activeTab === "signup" ? "🚀 Create Account" : "🔓 Login"}`}
            </button>
          </form>
        </div>
      )}

      {/* ==============================
          Instructions
          ============================== */}
      <div style={{ background: "#e3f2fd", padding: "20px", borderRadius: "8px", marginTop: "30px" }}>
        <h3 style={{ marginTop: 0 }}>🔍 Testing Instructions</h3>
        <ol style={{ fontSize: "14px", lineHeight: "1.8" }}>
          <li>Select a user role (Customer, Designer, Mentor, or Model)</li>
          <li><strong>For Signup:</strong> Choose Signup tab → Fill in the form → Submit</li>
          <li><strong>For Login:</strong> After signup, switch to Login tab → Click "Use Last Signup Email & Password" → Submit</li>
          <li>Modify any fields as needed</li>
          <li>Open browser console (F12) to see detailed API logs</li>
          <li>Check Redux state above for token and user data</li>
        </ol>
        <p style={{ fontSize: "13px", color: "#555", marginBottom: 0 }}>
          <strong>Note:</strong> Designer signups require admin approval. The "Use Last Signup Email & Password" button automatically copies credentials from your last signup to the login form.
        </p>
      </div>
    </div>
  );
};

export default AuthTest;
