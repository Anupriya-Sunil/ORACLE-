// Viewcomplaint.jsx  (MUI same style like District/Product pages)
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Box,
  Paper,
  TextField,
  Button,
  IconButton,
  Typography,
  Chip,
  Alert,
  Snackbar,
  InputAdornment,
  CircularProgress,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
} from "@mui/material";
import {
  Search,
  Close,
  GridView,
  TuneRounded,
  ReportProblem as ComplaintIcon,
  Reply as ReplyIcon,
} from "@mui/icons-material";
import { styled, keyframes } from "@mui/material/styles";
import { Link } from "react-router";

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
  maxWidth: 1200,
  margin: "0 auto",
}));

/* ── Hero ── */
const HeroSection = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  flexWrap: "wrap",
  marginBottom: 22,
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
  fontSize: "2.1rem",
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

/* ── Stat Cards ── */
const StatsRow = styled(Box)(() => ({
  display: "flex",
  gap: 14,
  marginBottom: 18,
  flexWrap: "wrap",
  animation: `${fadeSlideUp} 0.5s 0.1s ease both`,
}));

const StatCard = styled(Paper)(() => ({
  flex: "1 1 180px",
  minWidth: 160,
  padding: "14px 18px",
  borderRadius: "16px",
  background: "var(--color-surface)",
  border: "1px solid var(--color-divider)",
  boxShadow: "var(--shadow-sm)",
  display: "flex",
  alignItems: "center",
  gap: 12,
  transition: "all 0.25s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "var(--shadow-lg)",
    borderColor: "var(--color-primary)",
  },
}));

const StatIconBox = styled(Box)(() => ({
  width: 40,
  height: 40,
  borderRadius: "12px",
  background:
    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
}));

const StatValue = styled(Typography)(() => ({
  fontWeight: 950,
  fontSize: "1.5rem",
  lineHeight: 1,
  color: "var(--color-text-primary)",
}));

const StatLabel = styled(Typography)(() => ({
  fontWeight: 600,
  fontSize: "0.75rem",
  color: "var(--color-text-secondary)",
  textTransform: "uppercase",
  letterSpacing: "0.8px",
}));

/* ── Search ── */
const SearchWrap = styled(Box)(() => ({
  display: "flex",
  gap: 10,
  marginBottom: 16,
  animation: `${fadeSlideUp} 0.5s 0.2s ease both`,
}));

const SearchField = styled(TextField)(() => ({
  flex: 1,
  "& .MuiOutlinedInput-root": {
    borderRadius: "16px",
    background: "var(--color-surface)",
    fontSize: "0.95rem",
    fontWeight: 700,
    minHeight: 46,
    boxShadow: "var(--shadow-sm)",
    transition: "all 0.22s ease",
    "&:hover": { boxShadow: "var(--shadow-md)" },
    "&.Mui-focused": {
      boxShadow: "0 0 0 3px var(--color-primary-light), var(--shadow-md)",
    },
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
  },
  "& input": { color: "var(--color-text-primary)" },
}));

/* ── Table ── */
const TableWrap = styled(Paper)(() => ({
  background: "var(--color-surface)",
  borderRadius: "20px",
  boxShadow: "var(--shadow-xl)",
  overflow: "hidden",
  border: "1px solid var(--color-divider)",
  animation: `${fadeSlideUp} 0.5s 0.3s ease both`,
}));

const TableToolbar = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 18px",
  borderBottom: "1px solid var(--color-divider)",
  background: "var(--color-surface)",
}));

const StyledTableHead = styled(TableHead)(() => ({
  "& tr": {
    background:
      "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  },
  "& th": {
    color: "var(--color-text-on-primary)",
    fontWeight: 900,
    fontSize: "0.78rem",
    letterSpacing: "1px",
    textTransform: "uppercase",
    padding: "14px 18px",
    borderBottom: "none",
    whiteSpace: "nowrap",
  },
}));

const StyledRow = styled(TableRow)(({ idx }) => ({
  background: idx % 2 === 0 ? "transparent" : "var(--color-bg)",
  transition: "all 0.2s ease",
  "&:hover": {
    background: "var(--color-primary-light)",
    "& td": { borderColor: "transparent" },
  },
  "&:last-child td": { borderBottom: "none" },
}));

const Cell = styled(TableCell)(() => ({
  padding: "12px 18px",
  fontSize: "0.92rem",
  color: "var(--color-text-primary)",
  borderBottom: "1px solid var(--color-divider)",
  verticalAlign: "middle",
}));

const IDPill = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 36,
  height: 28,
  borderRadius: "8px",
  background:
    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  color: "var(--color-text-on-primary)",
  fontWeight: 900,
  fontSize: "0.78rem",
  padding: "0 10px",
}));

const BadgePill = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "var(--color-primary-light)",
  border: "1.5px solid var(--color-primary)",
  borderRadius: "12px",
  padding: "6px 14px",
  fontWeight: 850,
  fontSize: "0.9rem",
  color: "var(--color-primary-dark)",
  transition: "all 0.2s ease",
  maxWidth: "100%",
  "& span": {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  "&:hover": {
    background: "var(--color-accent-light)",
    boxShadow: "var(--shadow-primary)",
  },
}));

const ReplyBtn = styled(Button)(() => ({
  borderRadius: "12px",
  fontWeight: 900,
  textTransform: "none",
  borderWidth: "1.5px",
  padding: "7px 12px",
}));

const EmptyState = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "60px 24px",
  gap: 12,
}));

const EmptyIconRing = styled(Box)(() => ({
  width: 72,
  height: 72,
  borderRadius: "50%",
  background: "var(--color-primary-light)",
  border: "2px dashed var(--color-primary)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: 4,
}));

/* ── Component ── */
const Viewcomplaint = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showSnackbar = (message, severity = "success") =>
    setSnackbar({ open: true, message, severity });

  const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  const loadComplaints = () => {
    setLoading(true);
    axios
      .get(`${API}/Complaint/`)
      .then((res) => setComplaints(res.data?.complaintdata || []))
      .catch(() => showSnackbar("Failed to load complaints", "error"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  useEffect(() => setPage(0), [searchTerm]);

  const filteredComplaints = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return complaints;
    return complaints.filter((c) => {
      const t = (c.complaint_title || "").toLowerCase();
      const d = (c.complaint_content || "").toLowerCase();
      return t.includes(term) || d.includes(term);
    });
  }, [complaints, searchTerm]);

  const paginatedComplaints = useMemo(
    () => filteredComplaints.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filteredComplaints, page, rowsPerPage]
  );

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
            <Title>Complaint Management</Title>
            <SubTitle>View complaints and reply to users</SubTitle>
          </TitleGroup>
        </HeroSection>

        {/* ── Stats ── */}
        <StatsRow>
          <StatCard>
            <StatIconBox>
              <ComplaintIcon sx={{ color: "var(--color-text-on-primary)", fontSize: "1.2rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{complaints.length}</StatValue>
              <StatLabel>Total Complaints</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox sx={{ background: "linear-gradient(135deg, var(--color-success) 0%, #20c997 100%)" }}>
              <Search sx={{ color: "var(--color-text-on-primary)", fontSize: "1.2rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{filteredComplaints.length}</StatValue>
              <StatLabel>Showing</StatLabel>
            </Box>
          </StatCard>
        </StatsRow>

        {/* ── Search ── */}
        <SearchWrap>
          <SearchField
            placeholder="Search by title / description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: "var(--color-primary)", fontSize: "1.2rem" }} />
                </InputAdornment>
              ),
              endAdornment: searchTerm && (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => setSearchTerm("")}
                    sx={{ color: "var(--color-text-secondary)" }}
                  >
                    <Close fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </SearchWrap>

        {/* ── Table ── */}
        <TableWrap>
          <TableToolbar>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <TuneRounded sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: "0.88rem",
                  color: "var(--color-text-secondary)",
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                }}
              >
                Complaint Records
              </Typography>
            </Box>

            <Chip
              label={`${filteredComplaints.length} of ${complaints.length}`}
              size="small"
              sx={{
                height: 26,
                fontWeight: 900,
                fontSize: "0.78rem",
                background: "var(--color-primary-light)",
                color: "var(--color-primary-dark)",
                border: "1.5px solid var(--color-primary)",
              }}
            />
          </TableToolbar>

          {loading ? (
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 9, gap: 2 }}>
              <Box sx={{ position: "relative" }}>
                <CircularProgress
                  size={56}
                  thickness={3}
                  sx={{ color: "var(--color-primary)", "& .MuiCircularProgress-circle": { strokeLinecap: "round" } }}
                />
                <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <ComplaintIcon sx={{ fontSize: "1.2rem", color: "var(--color-primary)" }} />
                </Box>
              </Box>
              <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 800, fontSize: "0.92rem" }}>
                Loading complaints...
              </Typography>
            </Box>
          ) : (
            <>
              <TableContainer sx={{ overflowX: "auto" }}>
                <Table sx={{ width: "100%", minWidth: 900 }}>
                  <StyledTableHead>
                    <TableRow>
                      <TableCell sx={{ width: 90 }} align="center">
                        #
                      </TableCell>
                      <TableCell sx={{ width: 240 }}>Title</TableCell>
                      <TableCell>Description</TableCell>
                      <TableCell sx={{ width: 170 }} align="center">
                        Action
                      </TableCell>
                    </TableRow>
                  </StyledTableHead>

                  <TableBody>
                    {paginatedComplaints.length === 0 ? (
                      <TableRow>
                        <Cell colSpan={4}>
                          <EmptyState>
                            <EmptyIconRing>
                              <ComplaintIcon sx={{ fontSize: "2rem", color: "var(--color-primary)" }} />
                            </EmptyIconRing>
                            <Typography sx={{ fontWeight: 900, color: "var(--color-text-primary)", fontSize: "1rem" }}>
                              No complaints found
                            </Typography>
                            <Typography sx={{ color: "var(--color-text-secondary)", fontSize: "0.88rem" }}>
                              {searchTerm ? `No results for "${searchTerm}"` : "No complaints available."}
                            </Typography>
                            {searchTerm && (
                              <Button
                                size="small"
                                onClick={() => setSearchTerm("")}
                                startIcon={<Close />}
                                sx={{ fontWeight: 900, textTransform: "none", borderRadius: "12px", color: "var(--color-primary)" }}
                              >
                                Clear Search
                              </Button>
                            )}
                          </EmptyState>
                        </Cell>
                      </TableRow>
                    ) : (
                      paginatedComplaints.map((c, index) => (
                        <StyledRow key={c.id} idx={index}>
                          <Cell align="center">
                            <IDPill>{page * rowsPerPage + index + 1}</IDPill>
                          </Cell>

                          <Cell>
                            <BadgePill title={c.complaint_title || ""}>
                              <ComplaintIcon sx={{ fontSize: "1rem", color: "var(--color-primary)" }} />
                              <span>{c.complaint_title || "—"}</span>
                            </BadgePill>
                          </Cell>

                          <Cell>
                            <Typography
                              sx={{
                                fontWeight: 700,
                                color: "var(--color-text-primary)",
                                lineHeight: 1.6,
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }}
                              title={c.complaint_content || ""}
                            >
                              {c.complaint_content || "—"}
                            </Typography>
                          </Cell>

                          <Cell align="center">
                            <Tooltip title="Reply to complaint" arrow>
                              <ReplyBtn
                                variant="outlined"
                                startIcon={<ReplyIcon />}
                                component={Link}
                                to={`/Admin/Reply/${c.id}`}
                              >
                                Reply
                              </ReplyBtn>
                            </Tooltip>
                          </Cell>
                        </StyledRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box sx={{ borderTop: "1px solid var(--color-divider)", background: "var(--color-surface-elevated)" }}>
                <TablePagination
                  rowsPerPageOptions={[5, 10, 25, 50]}
                  component="div"
                  count={filteredComplaints.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={(e, newPage) => setPage(newPage)}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));
                    setPage(0);
                  }}
                  sx={{
                    "& .MuiTablePagination-toolbar": { padding: "8px 16px" },
                    "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
                      fontWeight: 800,
                      color: "var(--color-text-secondary)",
                      fontSize: "0.85rem",
                    },
                    "& .MuiTablePagination-select": {
                      fontWeight: 900,
                      color: "var(--color-primary)",
                      borderRadius: "10px",
                      background: "var(--color-primary-light)",
                      padding: "4px 8px",
                    },
                    "& .MuiIconButton-root": {
                      color: "var(--color-primary)",
                      borderRadius: "10px",
                      "&:hover": { background: "var(--color-primary-light)" },
                    },
                  }}
                />
              </Box>
            </>
          )}
        </TableWrap>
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

export default Viewcomplaint;