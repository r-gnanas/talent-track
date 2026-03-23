import { useState, useEffect } from "react";
import "../styles/TalentProfile.css";
import { createCandidate, updateCandidate, getCandidateById } from "../services/TalentService";

export default function TalentProfile({ onSuccess, mode, initialData, editIndex }) {

  const initialState = {
    captive: "",
    candidateName: "",
    emailId: "",
    //candidateResume: "",
    jrssPrimary: "",
    panelistName: "",
    profileReceivedDate: "",
    technicalEvaluationDate: "",
    progress: "",
    status: "",
    location: "",
    comments: ""
  };

  const [formData, setFormData] = useState(initialState);
  const [resumeFile, setResumeFile] = useState(null);

  const isView = mode === "view";

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {

    if (isView) return;

    if (e.target.type === "file") {
      const file = e.target.files[0] || null;
      setResumeFile(file);
      //setFormData({ ...formData, resume: file?.name || "" });

    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    }
  };

  const validateForm = () => {

    const today = new Date().toISOString().split("T")[0];

    if (
      !formData.captive ||
      !formData.candidateName ||
      !formData.emailId ||
      !formData.jrssPrimary ||
      !formData.panelistName ||
      !formData.profileReceivedDate ||
      !formData.technicalEvaluationDate ||
      !formData.progress ||
      !formData.status ||
      !formData.location
    ) {
      alert("Please fill all mandatory fields.");
      return false;
    }

    if (formData.profileReceivedDate > today) {
      alert("Profile Received Date cannot be greater than today.");
      return false;
    }

    if (formData.technicalEvaluationDate < formData.profileReceivedDate) {
      alert("Technical Evaluation Date must be greater than Profile Received Date.");
      return false;
    }

    return true;
  };

  const handleSave = async () => {

    if (mode === "view") return;

    if (!validateForm()) return;

    if (mode === "edit") {
      await updateCandidate(editIndex, formData, resumeFile);
    } else {
      console.log("Creating candidate with data:", formData);
      await createCandidate(formData, resumeFile);
    }

    alert("Record Saved Successfully");

    if (onSuccess) onSuccess();

    setFormData(initialState);
  };

  const handleCancel = () => {
    if (onSuccess) onSuccess();
  };

  const handleReset = () => {
    if (mode !== "view") {
      setFormData(initialState);
    }
  };

  return (
    <div className="pet-container">

      <h2 className="form-title">
        {mode === "edit"
          ? "Edit Profile"
          : mode === "view"
            ? "View Profile"
            : "New Profile Form"}
      </h2>

      <div className="form-grid">

        <div className="form-group">
          <label>Captive / Non-Captive <span className="required">*</span></label>
          <select name="captive" value={formData.captive} onChange={handleChange} disabled={isView}>
            <option value="">Select</option>
            <option>Captive</option>
            <option>Non-Captive</option>
          </select>
        </div>

        <div className="form-group">
          <label>Candidate Name <span className="required">*</span></label>
          <input
            type="text"
            name="candidateName"
            value={formData.candidateName}
            onChange={handleChange}
            disabled={isView}
          />
        </div>

        <div className="form-group">
          <label>Email ID <span className="required">*</span></label>
          <input
            type="email"
            name="emailId"
            value={formData.emailId}
            onChange={handleChange}
            disabled={isView}
          />
        </div>

        <div className="form-group">
          <label>JRSS Primary <span className="required">*</span></label>
          <input
            type="text"
            name="jrssPrimary"
            value={formData.jrssPrimary}
            onChange={handleChange}
            disabled={isView}
          />
        </div>

        <div className="form-group">
          <label>Panelist Name <span className="required">*</span></label>
          <input
            type="text"
            name="panelistName"
            value={formData.panelistName}
            onChange={handleChange}
            disabled={isView}
          />
        </div>

        <div className="form-group">
          <label>Profile Received Date <span className="required">*</span></label>
          <input
            type="date"
            name="profileReceivedDate"
            value={formData.profileReceivedDate}
            onChange={handleChange}
            disabled={isView}
          />
        </div>

        <div className="form-group">
          <label>Technical Evaluation Date <span className="required">*</span></label>
          <input
            type="date"
            name="technicalEvaluationDate"
            value={formData.technicalEvaluationDate}
            onChange={handleChange}
            disabled={isView}
          />
        </div>

        <div className="form-group">
          <label>Progress <span className="required">*</span></label>
          <select name="progress" value={formData.progress} onChange={handleChange} disabled={isView}>
            <option value="">Select</option>
            <option>Dropped</option>
            <option>In Progress</option>
            <option>Confirmed</option>
          </select>
        </div>

        <div className="form-group">
          <label>Status <span className="required">*</span></label>
          <select name="status" value={formData.status} onChange={handleChange} disabled={isView}>
            <option value="">Select</option>
            <option>Selected</option>
            <option>Rejected</option>
            <option>InProgress</option>
          </select>
        </div>

        <div className="form-group">
          <label>Location <span className="required">*</span></label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            disabled={isView}
          />
        </div>

        <div className="form-group">
          <label>Upload Resume</label>
          <input
            type="file"
            name="candidateResume"
            accept=".pdf,.doc,.docx"
            onChange={handleChange}
            disabled={isView}
          />
        </div>

        <div className="form-group full-width">
          <label>Comments</label>
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            disabled={isView}
          />
        </div>

      </div>

      <div className={`toolbar-panel ${isView ? "view-mode" : ""}`}>

        {!isView && (
          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
        )}

        {!isView && (
          <button className="reset-btn" onClick={handleReset}>
            Reset
          </button>
        )}

        <button className="cancel-btn" onClick={handleCancel}>
          Close
        </button>

      </div>

    </div>
  );
}