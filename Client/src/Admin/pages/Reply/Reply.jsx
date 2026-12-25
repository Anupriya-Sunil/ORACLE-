// Reply.jsx (MUI same theme like District/Product/Shop)
import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  Chip,
  Alert,
  Snackbar,
  InputAdornment,
} from "@mui/material";
import {
  GridView,
  Close,
  Reply as ReplyIcon,
  Send as SendIcon,
  ChatBubbleOutline as MessageIcon,
} from "@mui/icons-material";
import { styled, keyframes } from "@mui/material/styles";
import { useParams, useNavigate } from "react-router";

const API = "http://127.0.0.1:8000";

/* ── Animations ── */
const fadeSlideUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ── Layout ── */
const PageWrap = styled(Box)(() => ({
  padding: "28px 24px",
  marginTop: 70,
  background: "var(--color-bg)",
  minHeight: "100vh",
  position: "relative",
  "&::before": {
    content: '""',
    position: "fixed",
    inset: 0,
    background:
      "radial-gradient(ellipse 80% 50% at 50% -10%, var(--color-primary-light) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
}));

const ContentWrap = styled(Box)(() => ({
  position: "relative",
  zIndex: 1,
  maxWidth: 900,
  margin: "0 auto",
}));

/* ── Hero ── */
const HeroSection = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  flexWrap: "wrap",
  marginBottom: 18,
  animation: `${fadeSlideUp} 0.5s ease both`,
}));

const TitleGroup = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: 6,
}));

const TitleBadge = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  background: "var(--color-accent-light)",
  border: "1.5px solid var(--color-accent)",
  borderRadius: "100px",
  padding: "3px 12px",
  width: "fit-content",
  marginBottom: 4,
}));

const TitleBadgeText = styled(Typography)(() => ({
  fontSize: "0.72rem",
  fontWeight: 900,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  color: "var(--color-primary-dark)",
}));

const Title = styled(Typography)(() => ({
  fontWeight: 950,
  letterSpacing: "-1px",
  fontSize: "2.0rem",
  lineHeight: 1.1,
  background:
    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
}));

const SubTitle = styled(Typography)(() => ({
  color: "var(--color-text-secondary)",
  fontWeight: 600,
  fontSize: "0.9rem",
}));

/* ── Panel ── */
const Panel = styled(Paper)(() => ({
  borderRadius: "20px",
  background: "var(--color-surface)",
  border: "1.5px solid var(--color-divider)",
  boxShadow: "var(--shadow-xl)",
  overflow: "hidden",
  animation: `${fadeSlideUp} 0.5s 0.1s ease both`,
}));

const PanelHeader = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "16px 20px",
  background:
    "linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent-light) 100%)",
  borderBottom: "1px solid var(--color-divider)",
}));

const PanelBody = styled(Box)(() => ({
  padding: "18px 20px 20px",
}));

const StyledInput = styled(TextField)(() => ({
  width: "100%",
  "& .MuiOutlinedInput-root": {
    borderRadius: "16px",
    background: "var(--color-bg)",
    fontSize: "0.98rem",
    fontWeight: 750,
    transition: "all 0.22s ease",
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--color-primary)",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--color-input-focus)",
      borderWidth: "2px",
    },
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "var(--color-input-border)",
    borderWidth: "1.5px",
    transition: "all 0.22s ease",
  },
  "& .MuiInputLabel-root": {
    fontWeight: 900,
    color: "var(--color-text-secondary)",
    "&.Mui-focused": { color: "var(--color-primary)" },
  },
  "& textarea": { color: "var(--color-text-primary)" },
}));

const PrimaryBtn = styled(Button)(() => ({
  borderRadius: "14px",
  fontWeight: 900,
  textTransform: "none",
  padding: "9px 18px",
  fontSize: "0.92rem",
  background:
    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  color: "var(--color-text-on-primary)",
  boxShadow: "var(--shadow-primary)",
  letterSpacing: "-0.2px",
  transition: "all 0.22s ease",
  "&:hover": {
    background:
      "linear-gradient(135deg, var(--color-primary-hover) 0%, var(--color-secondary-hover) 100%)",
    transform: "translateY(-2px)",
    boxShadow: "0 12px 28px rgba(255, 107, 53, 0.32)",
  },
  "&:active": { transform: "translateY(0)" },
}));

const GhostBtn = styled(Button)(() => ({
  borderRadius: "14px",
  fontWeight: 900,
  textTransform: "none",
  padding: "9px 18px",
  fontSize: "0.92rem",
  letterSpacing: "-0.2px",
}));

const Reply = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [reply, setReply] = useState("");
  const [saving, setSaving] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnackbar = (message, severity = "success") =>
    setSnackbar({ open: true, message, severity });

  const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  const resetForm = () => setReply("");

  const handleSubmit = async () => {
    if (!reply.trim()) return showSnackbar("Please type a reply", "error");

    try {
      setSaving(true);
      await axios.put(`${API}/Reply/${id}`, { complaint_reply: reply });
      showSnackbar("Reply submitted successfully!");
      resetForm();

      // optional: go back to complaints page after success
      setTimeout(() => navigate("/Admin/Viewcomplaint"), 600);
    } catch (e) {
      showSnackbar("Failed to submit reply", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageWrap>
      <ContentWrap>
        {/* ── Hero ── */}
        <HeroSection>
          <TitleGroup>
            <TitleBadge>
              <GridView sx={{ fontSize: "0.75rem", color: "var(--color-primary)" }} />
              <TitleBadgeText>Administration</TitleBadgeText>
            </TitleBadge>
            <Title>Reply to Complaint</Title>
            <SubTitle>Write your response and submit to the user</SubTitle>
          </TitleGroup>
        </HeroSection>

        {/* ── Reply Panel ── */}
        <Panel>
          <PanelHeader>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "12px",
                  background:
                    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ReplyIcon sx={{ color: "#fff" }} />
              </Box>

              <Box>
                <Typography sx={{ fontWeight: 950, fontSize: "1.02rem" }}>
                  Compose Reply
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    color: "var(--color-text-secondary)",
                  }}
                >
                  Complaint ID: #{id}
                </Typography>
              </Box>

              <Chip
                label="Reply"
                size="small"
                sx={{
                  height: 22,
                  fontSize: "0.7rem",
                  fontWeight: 900,
                  ml: 1,
                  background: "var(--color-primary-light)",
                  color: "var(--color-primary)",
                  border: "1px solid var(--color-primary)",
                }}
              />
            </Box>

            <IconButton
              size="small"
              onClick={() => navigate(-1)}
              sx={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-divider)",
                "&:hover": {
                  background: "var(--color-error-light)",
                  color: "var(--color-error)",
                },
              }}
            >
              <Close fontSize="small" />
            </IconButton>
          </PanelHeader>

          <PanelBody>
            <StyledInput
              label="Your Reply"
              placeholder="Type your reply here..."
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              multiline
              minRows={6}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MessageIcon sx={{ color: "var(--color-primary)", mt: 0.2 }} />
                  </InputAdornment>
                ),
              }}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 1,
                mt: 2,
                flexWrap: "wrap",
              }}
            >
              <GhostBtn
                variant="outlined"
                onClick={resetForm}
                startIcon={<Close />}
                sx={{
                  borderColor: "var(--color-error)",
                  borderWidth: "1.5px",
                  color: "var(--color-error)",
                  "&:hover": {
                    borderColor: "var(--color-error)",
                    background: "var(--color-error-light)",
                  },
                }}
              >
                Clear
              </GhostBtn>

              <PrimaryBtn
                onClick={handleSubmit}
                startIcon={<SendIcon />}
                disabled={saving}
                sx={{ minWidth: 160 }}
              >
                {saving ? "Submitting..." : "Submit Reply"}
              </PrimaryBtn>
            </Box>
          </PanelBody>
        </Panel>
      </ContentWrap>

      {/* ── Snackbar ── */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{
            borderRadius: "14px",
            fontWeight: 900,
            fontSize: "0.92rem",
            boxShadow: "var(--shadow-xl)",
            minWidth: "280px",
            padding: "10px 16px",
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageWrap>
  );
};

export default Reply;