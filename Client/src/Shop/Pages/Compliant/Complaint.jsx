import React, { useEffect, useState } from "react";
import Styles from "./Complaint.module.css";
import axios from "axios";
import {
  Box,
  Paper,
  Typography,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  TextField,
  InputAdornment,
  Chip,
} from "@mui/material";

import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import TitleIcon from "@mui/icons-material/Title";
import DescriptionIcon from "@mui/icons-material/Description";
import SendIcon from "@mui/icons-material/Send";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import ListAltIcon from "@mui/icons-material/ListAlt";

const API = "http://127.0.0.1:8000";

const Complaint = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [complaints, setComplaints] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [snack, setSnack] = useState({
    open: false,
    msg: "",
    severity: "success",
  });

  const showSnack = (msg, severity = "success") =>
    setSnack({ open: true, msg, severity });

  const closeSnack = () => setSnack((s) => ({ ...s, open: false }));

  const loadComplaint = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/Complaint/`);
      setComplaints(res.data.complaintdata || []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load complaints", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaint();
  }, []);

  const handlesubmit = async () => {
    if (!title.trim()) return showSnack("Enter complaint title", "error");
    if (!content.trim()) return showSnack("Enter complaint content", "error");

    try {
      setSaving(true);

      const Fdata = new FormData();
      Fdata.append("complaint_title", title);
      Fdata.append("complaint_content", content);
      Fdata.append("shop_id", sessionStorage.getItem("sid"));

      await axios.post(`${API}/Complaint/`, Fdata);

      showSnack("Complaint submitted successfully", "success");

      setTitle("");
      setContent("");
      loadComplaint();
    } catch (err) {
      console.error(err);
      showSnack("Submission failed", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box className={Styles.page}>
      <Paper className={Styles.card}>
        {/* Header */}
        <Box className={Styles.header}>
          <Box>
            <Typography className={Styles.badge}>
              <span className={Styles.dot} />
              SUPPORT
            </Typography>

            <Typography className={Styles.title}>
              Complaint Management
            </Typography>

            <Typography className={Styles.subtitle}>
              Submit and manage your complaints
            </Typography>
          </Box>

          <Chip
            icon={<ListAltIcon />}
            label={`Total: ${complaints.length}`}
            className={Styles.typeChip}
          />
        </Box>

        {loading ? (
          <Box className={Styles.loading}>
            <CircularProgress />
            <Typography className={Styles.loadingText}>
              Loading...
            </Typography>
          </Box>
        ) : (
          <Box className={Styles.body}>
            {/* LEFT PREVIEW */}
            <Box className={Styles.previewBox}>
              <Box className={Styles.previewIconRing}>
                <div className={Styles.previewIconInner}>
                  <ReportProblemIcon className={Styles.previewIcon} />
                </div>
              </Box>

              <Typography className={Styles.previewTitle}>
                {title || "Complaint Title"}
              </Typography>

              <Typography className={Styles.previewSub}>
                {content || "Complaint description preview..."}
              </Typography>

              <Box className={Styles.previewMeta}>
                <div className={Styles.previewPill}>
                  <ListAltIcon className={Styles.pillIcon} />
                  <span>Total Complaints: {complaints.length}</span>
                </div>
              </Box>
            </Box>

            {/* RIGHT FORM */}
            <Box className={Styles.details}>
              <Box className={Styles.formGrid}>
                {/* Title */}
                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <TitleIcon />
                  </Box>

                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>
                      Complaint Title
                    </Typography>

                    <TextField
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter complaint title"
                      className={Styles.input}
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <TitleIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Box>

                {/* Content */}
                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <DescriptionIcon />
                  </Box>

                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>
                      Complaint Content
                    </Typography>

                    <TextField
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Describe your complaint"
                      multiline
                      rows={4}
                      className={Styles.input}
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <DescriptionIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Box>
              </Box>

              {/* Actions */}
              <Box className={Styles.actions}>
                <Button
                  onClick={handlesubmit}
                  disabled={saving}
                  startIcon={<SendIcon />}
                  className={Styles.primaryBtn}
                  type="button"
                >
                  {saving ? "Submitting..." : "Submit Complaint"}
                </Button>

                <Button
                  onClick={() => {
                    setTitle("");
                    setContent("");
                  }}
                  disabled={saving}
                  startIcon={<RestartAltIcon />}
                  className={Styles.ghostBtn}
                  type="button"
                >
                  Reset
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Paper>

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={closeSnack}
          severity={snack.severity}
          variant="filled"
          sx={{ fontWeight: 900 }}
        >
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Complaint;