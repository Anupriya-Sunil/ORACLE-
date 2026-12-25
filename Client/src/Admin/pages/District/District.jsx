import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
    Box,
    Card,
    CardContent,
    TextField,
    Button,
    IconButton,
    Typography,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Alert,
    Snackbar,
    InputAdornment,
    CircularProgress,
    Tooltip,
    Collapse,
    Fade,
    Divider,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
} from "@mui/material";
import {
    Add,
    Edit,
    Delete,
    Search,
    LocationCity as DistrictIcon,
    Close,
    Save,
    ExpandLess,
    GridView,
    TuneRounded,
} from "@mui/icons-material";
import { styled, keyframes } from "@mui/material/styles";

const API = "http://127.0.0.1:8000";

/* ── Animations ── */
const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const fadeSlideUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--color-primary-rgb, 255,107,53), 0.35); }
  50%       { box-shadow: 0 0 0 8px rgba(var(--color-primary-rgb, 255,107,53), 0); }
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
    maxWidth: 1100,
    margin: "0 auto",
}));

/* ── Hero Header ── */
const HeroSection = styled(Box)(() => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    flexWrap: "wrap",
    marginBottom: 28,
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

const HeaderActions = styled(Box)(() => ({
    display: "flex",
    gap: 10,
    alignItems: "center",
    flexWrap: "wrap",
}));

/* ── Stat Cards ── */
const StatsRow = styled(Box)(() => ({
    display: "flex",
    gap: 14,
    marginBottom: 22,
    flexWrap: "wrap",
    animation: `${fadeSlideUp} 0.5s 0.1s ease both`,
}));

const StatCard = styled(Paper)(() => ({
    flex: "1 1 160px",
    minWidth: 140,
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

/* ── Buttons ── */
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

/* ── Form Panel ── */
const FormPanel = styled(Paper)(() => ({
    borderRadius: "20px",
    background: "var(--color-surface)",
    border: "1.5px solid var(--color-divider)",
    boxShadow: "var(--shadow-lg)",
    overflow: "hidden",
    marginBottom: 20,
    animation: `${fadeSlideUp} 0.3s ease both`,
}));

const FormHeader = styled(Box)(() => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 20px",
    background:
        "linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent-light) 100%)",
    borderBottom: "1px solid var(--color-divider)",
}));

const FormBody = styled(Box)(() => ({
    padding: "20px",
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
    flexWrap: "wrap",
}));

const StyledInput = styled(TextField)(() => ({
    flex: 1,
    minWidth: 220,
    "& .MuiOutlinedInput-root": {
        borderRadius: "14px",
        background: "var(--color-bg)",
        fontSize: "0.95rem",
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
        fontWeight: 800,
        color: "var(--color-text-secondary)",
        "&.Mui-focused": { color: "var(--color-primary)" },
    },
    "& input": { color: "var(--color-text-primary)" },
}));

/* ── Search Bar ── */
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

const DistrictBadge = styled(Box)(() => ({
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
    "&:hover": {
        background: "var(--color-accent-light)",
        boxShadow: "var(--shadow-primary)",
    },
}));

const ActionBtn = styled(IconButton)(({ variant }) => {
    const isDelete = variant === "delete";
    return {
        width: 36,
        height: 36,
        borderRadius: "10px",
        background: isDelete ? "var(--color-error-light)" : "var(--color-success-light)",
        color: isDelete ? "var(--color-error)" : "var(--color-success)",
        border: `1.5px solid ${isDelete ? "var(--color-error)" : "var(--color-success)"}`,
        opacity: 0.8,
        transition: "all 0.2s ease",
        "&:hover": {
            opacity: 1,
            transform: "translateY(-2px)",
            boxShadow: isDelete
                ? "0 6px 16px rgba(220,53,69,0.25)"
                : "0 6px 16px rgba(40,167,69,0.25)",
        },
    };
});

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

/* ── District Component ── */
const District = () => {
    const [district, setDistrict] = useState("");
    const [districts, setDistricts] = useState([]);
    const [editdistrictId, setEditdistrictId] = useState(0);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [districtToDelete, setDistrictToDelete] = useState(null);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

    useEffect(() => { loadDistricts(); }, []);
    useEffect(() => setPage(0), [searchTerm]);

    const showSnackbar = (message, severity = "success") =>
        setSnackbar({ open: true, message, severity });

    const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

    const loadDistricts = () => {
        setLoading(true);
        axios
            .get(`${API}/District/`)
            .then((res) => setDistricts(res.data?.districtdata || []))
            .catch(() => showSnackbar("Failed to load districts", "error"))
            .finally(() => setLoading(false));
    };

    const resetForm = () => { setEditdistrictId(0); setDistrict(""); setShowForm(false); };

    const handlesubmit = () => {
        if (!district.trim()) { showSnackbar("Please enter a district name", "error"); return; }
        const Fdata = { district_name: district };
        if (editdistrictId === 0) {
            axios.post(`${API}/District/`, Fdata)
                .then(() => { showSnackbar("District created successfully!"); setDistrict(""); setShowForm(false); loadDistricts(); })
                .catch(() => showSnackbar("Failed to create district", "error"));
        } else {
            axios.put(`${API}/Editdistrict/${editdistrictId}`, Fdata)
                .then(() => { showSnackbar("District updated successfully!"); resetForm(); loadDistricts(); })
                .catch(() => showSnackbar("Failed to update district", "error"));
        }
    };

    const getEditData = (d) => { setEditdistrictId(d.id); setDistrict(d.district_name); setShowForm(true); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const handleDelete = (d) => { setDistrictToDelete(d); setOpenDeleteDialog(true); };

    const confirmDelete = () => {
        if (!districtToDelete) return;
        axios.delete(`${API}/Deletedistrict/${districtToDelete.id}`)
            .then(() => { showSnackbar("District deleted successfully!"); loadDistricts(); })
            .catch(() => showSnackbar("Failed to delete district", "error"))
            .finally(() => { setOpenDeleteDialog(false); setDistrictToDelete(null); });
    };

    const filteredDistricts = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();
        return term ? districts.filter((d) => (d.district_name || "").toLowerCase().includes(term)) : districts;
    }, [districts, searchTerm]);

    const paginatedDistricts = useMemo(() =>
        filteredDistricts.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
        [filteredDistricts, page, rowsPerPage]
    );

    return (
        <PageWrap>
            <ContentWrap>

                {/* ── Hero Header ── */}
                <HeroSection>
                    <TitleGroup>
                        <TitleBadge>
                            <GridView sx={{ fontSize: "0.75rem", color: "var(--color-primary)" }} />
                            <TitleBadgeText>Administration</TitleBadgeText>
                        </TitleBadge>
                        <Title>District Management</Title>
                        <SubTitle>Organize, manage and monitor your district data</SubTitle>
                    </TitleGroup>

                    <HeaderActions>
                        <PrimaryBtn
                            startIcon={showForm ? <ExpandLess /> : <Add />}
                            onClick={() => {
                                setShowForm(!showForm);
                                if (!showForm) { setEditdistrictId(0); setDistrict(""); }
                            }}
                        >
                            {showForm ? "Hide Form" : "Add District"}
                        </PrimaryBtn>
                    </HeaderActions>
                </HeroSection>

                {/* ── Stat Cards ── */}
                <StatsRow>
                    <StatCard>
                        <StatIconBox>
                            <DistrictIcon sx={{ color: "var(--color-text-on-primary)", fontSize: "1.2rem" }} />
                        </StatIconBox>
                        <Box>
                            <StatValue>{districts.length}</StatValue>
                            <StatLabel>Total Districts</StatLabel>
                        </Box>
                    </StatCard>
                    <StatCard>
                        <StatIconBox sx={{
                            background: "linear-gradient(135deg, var(--color-success) 0%, #20c997 100%)",
                        }}>
                            <Search sx={{ color: "var(--color-text-on-primary)", fontSize: "1.2rem" }} />
                        </StatIconBox>
                        <Box>
                            <StatValue>{filteredDistricts.length}</StatValue>
                            <StatLabel>Showing</StatLabel>
                        </Box>
                    </StatCard>
                </StatsRow>

                {/* ── Form Panel ── */}
                <Collapse in={showForm} timeout={300}>
                    <FormPanel>
                        <FormHeader>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Box sx={{
                                    width: 32, height: 32, borderRadius: "10px",
                                    background: editdistrictId
                                        ? "linear-gradient(135deg, var(--color-success) 0%, #20c997 100%)"
                                        : "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                }}>
                                    {editdistrictId
                                        ? <Edit sx={{ color: "var(--color-text-on-primary)", fontSize: "1rem" }} />
                                        : <Add sx={{ color: "var(--color-text-on-primary)", fontSize: "1rem" }} />}
                                </Box>
                                <Typography sx={{ fontWeight: 900, color: "var(--color-text-primary)", fontSize: "1rem" }}>
                                    {editdistrictId ? "Edit District" : "Create New District"}
                                </Typography>
                                {editdistrictId
                                    ? <Chip label="Editing" size="small" sx={{ height: 22, fontSize: "0.7rem", fontWeight: 900, background: "var(--color-success-light)", color: "var(--color-success)", border: "1px solid var(--color-success)" }} />
                                    : <Chip label="New" size="small" sx={{ height: 22, fontSize: "0.7rem", fontWeight: 900, background: "var(--color-primary-light)", color: "var(--color-primary)", border: "1px solid var(--color-primary)" }} />}
                            </Box>
                            <IconButton size="small" onClick={resetForm} sx={{ background: "var(--color-surface)", border: "1px solid var(--color-divider)", "&:hover": { background: "var(--color-error-light)", color: "var(--color-error)" } }}>
                                <Close fontSize="small" />
                            </IconButton>
                        </FormHeader>

                        <FormBody>
                            <StyledInput
                                size="small"
                                label="District Name"
                                placeholder="Enter district name..."
                                value={district}
                                onChange={(e) => setDistrict(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handlesubmit()}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <DistrictIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <Box sx={{ display: "flex", gap: 8 }}>
                                <PrimaryBtn
                                    onClick={handlesubmit}
                                    startIcon={editdistrictId ? <Save /> : <Add />}
                                    sx={{
                                        minWidth: 120,
                                        ...(editdistrictId && {
                                            background: "linear-gradient(135deg, var(--color-success) 0%, #20c997 100%)",
                                            boxShadow: "0 6px 18px rgba(40,167,69,0.28)",
                                        }),
                                    }}
                                >
                                    {editdistrictId ? "Update" : "Create"}
                                </PrimaryBtn>

                                {editdistrictId && (
                                    <GhostBtn variant="outlined" onClick={resetForm} startIcon={<Close />} sx={{ borderColor: "var(--color-error)", borderWidth: "1.5px", color: "var(--color-error)", "&:hover": { borderColor: "var(--color-error)", background: "var(--color-error-light)" } }}>
                                        Cancel
                                    </GhostBtn>
                                )}
                            </Box>
                        </FormBody>
                    </FormPanel>
                </Collapse>

                {/* ── Search ── */}
                <SearchWrap>
                    <SearchField
                        placeholder="Search districts by name..."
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
                                    <IconButton size="small" onClick={() => setSearchTerm("")} sx={{ color: "var(--color-text-secondary)" }}>
                                        <Close fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />
                </SearchWrap>

                {/* ── Table ── */}
                <TableWrap>
                    {/* Toolbar */}
                    <TableToolbar>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <TuneRounded sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                            <Typography sx={{ fontWeight: 900, fontSize: "0.88rem", color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.8px" }}>
                                District Records
                            </Typography>
                        </Box>
                        <Box sx={{ display: "flex", gap: 8, alignItems: "center" }}>
                            <Chip
                                label={`${filteredDistricts.length} of ${districts.length}`}
                                size="small"
                                sx={{ height: 26, fontWeight: 900, fontSize: "0.78rem", background: "var(--color-primary-light)", color: "var(--color-primary-dark)", border: "1.5px solid var(--color-primary)" }}
                            />
                        </Box>
                    </TableToolbar>

                    {loading ? (
                        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 9, gap: 2 }}>
                            <Box sx={{ position: "relative" }}>
                                <CircularProgress size={56} thickness={3} sx={{ color: "var(--color-primary)", "& .MuiCircularProgress-circle": { strokeLinecap: "round" } }} />
                                <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <DistrictIcon sx={{ fontSize: "1.2rem", color: "var(--color-primary)" }} />
                                </Box>
                            </Box>
                            <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 800, fontSize: "0.92rem" }}>
                                Loading districts...
                            </Typography>
                        </Box>
                    ) : (
                        <>
                            <TableContainer>
                                <Table sx={{ width: "100%", tableLayout: "fixed" }}>
                                    <StyledTableHead>
                                        <TableRow>
                                            <TableCell width="90" align="center">#</TableCell>
                                            <TableCell>District Name</TableCell>
                                            <TableCell width="140" align="center">Actions</TableCell>
                                        </TableRow>
                                    </StyledTableHead>

                                    <TableBody>
                                        {paginatedDistricts.length === 0 ? (
                                            <TableRow>
                                                <Cell colSpan={3}>
                                                    <EmptyState>
                                                        <EmptyIconRing>
                                                            <DistrictIcon sx={{ fontSize: "2rem", color: "var(--color-primary)" }} />
                                                        </EmptyIconRing>
                                                        <Typography sx={{ fontWeight: 900, color: "var(--color-text-primary)", fontSize: "1rem" }}>
                                                            No districts found
                                                        </Typography>
                                                        <Typography sx={{ color: "var(--color-text-secondary)", fontSize: "0.88rem" }}>
                                                            {searchTerm ? `No results for "${searchTerm}"` : "Click 'Add District' to get started."}
                                                        </Typography>
                                                        {searchTerm && (
                                                            <GhostBtn size="small" onClick={() => setSearchTerm("")} startIcon={<Close />} sx={{ color: "var(--color-primary)", mt: 1 }}>
                                                                Clear Search
                                                            </GhostBtn>
                                                        )}
                                                    </EmptyState>
                                                </Cell>
                                            </TableRow>
                                        ) : (
                                            paginatedDistricts.map((d, index) => (
                                                <StyledRow key={d.id} idx={index}>
                                                    <Cell align="center">
                                                        <IDPill>
                                                            {page * rowsPerPage + index + 1}
                                                        </IDPill>
                                                    </Cell>

                                                    <Cell>
                                                        <DistrictBadge>
                                                            <DistrictIcon sx={{ fontSize: "1rem", color: "var(--color-primary)" }} />
                                                            {d.district_name}
                                                        </DistrictBadge>
                                                    </Cell>

                                                    <Cell align="center">
                                                        <Box sx={{ display: "flex", gap: 8, justifyContent: "center" }}>
                                                            <Tooltip title="Edit District" arrow>
                                                                <ActionBtn variant="edit" onClick={() => getEditData(d)}>
                                                                    <Edit sx={{ fontSize: "0.95rem" }} />
                                                                </ActionBtn>
                                                            </Tooltip>
                                                            <Tooltip title="Delete District" arrow>
                                                                <ActionBtn variant="delete" onClick={() => handleDelete(d)}>
                                                                    <Delete sx={{ fontSize: "0.95rem" }} />
                                                                </ActionBtn>
                                                            </Tooltip>
                                                        </Box>
                                                    </Cell>
                                                </StyledRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            {/* Pagination */}
                            <Box sx={{ borderTop: "1px solid var(--color-divider)", background: "var(--color-surface-elevated)" }}>
                                <TablePagination
                                    rowsPerPageOptions={[5, 10, 25, 50]}
                                    component="div"
                                    count={filteredDistricts.length}
                                    rowsPerPage={rowsPerPage}
                                    page={page}
                                    onPageChange={(e, newPage) => setPage(newPage)}
                                    onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
                                    sx={{
                                        "& .MuiTablePagination-toolbar": { padding: "8px 16px" },
                                        "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
                                            fontWeight: 800, color: "var(--color-text-secondary)", fontSize: "0.85rem",
                                        },
                                        "& .MuiTablePagination-select": {
                                            fontWeight: 900, color: "var(--color-primary)", borderRadius: "10px",
                                            background: "var(--color-primary-light)", padding: "4px 8px",
                                        },
                                        "& .MuiIconButton-root": {
                                            color: "var(--color-primary)", borderRadius: "10px",
                                            "&:hover": { background: "var(--color-primary-light)" },
                                        },
                                    }}
                                />
                            </Box>
                        </>
                    )}
                </TableWrap>
            </ContentWrap>

            {/* ── Delete Dialog ── */}
            <Dialog
                open={openDeleteDialog}
                onClose={() => setOpenDeleteDialog(false)}
                PaperProps={{
                    sx: {
                        background: "var(--color-surface)",
                        borderRadius: "20px",
                        minWidth: { xs: "90vw", sm: "420px" },
                        boxShadow: "var(--shadow-xl)",
                        border: "1.5px solid var(--color-error-light)",
                        overflow: "hidden",
                    },
                }}
            >
                {/* Dialog Header */}
                <Box sx={{
                    background: "var(--color-error-light)",
                    padding: "20px 24px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    borderBottom: "1px solid var(--color-error)",
                }}>
                    <Box sx={{ width: 40, height: 40, borderRadius: "12px", background: "var(--color-error)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Delete sx={{ color: "#fff", fontSize: "1.2rem" }} />
                    </Box>
                    <DialogTitle sx={{ p: 0, fontWeight: 950, fontSize: "1.15rem", color: "var(--color-error)" }}>
                        Delete District
                    </DialogTitle>
                </Box>

                <DialogContent sx={{ pt: 2.5, pb: 1 }}>
                    <DialogContentText sx={{ color: "var(--color-text-secondary)", fontSize: "0.95rem", lineHeight: 1.7, fontWeight: 600 }}>
                        Are you sure you want to delete{" "}
                        <strong style={{ color: "var(--color-error)", fontWeight: 950 }}>
                            "{districtToDelete?.district_name}"
                        </strong>
                        ? This action is permanent and cannot be undone.
                    </DialogContentText>
                </DialogContent>

                <DialogActions sx={{ p: 2, gap: 8 }}>
                    <GhostBtn onClick={() => setOpenDeleteDialog(false)} sx={{ color: "var(--color-text-secondary)", "&:hover": { background: "var(--color-divider)" } }}>
                        Cancel
                    </GhostBtn>
                    <PrimaryBtn
                        onClick={confirmDelete}
                        startIcon={<Delete />}
                        sx={{ background: "linear-gradient(135deg, var(--color-error) 0%, #c82333 100%)", boxShadow: "0 6px 18px rgba(220,53,69,0.28)", "&:hover": { boxShadow: "0 10px 24px rgba(220,53,69,0.38)" } }}
                    >
                        Delete District
                    </PrimaryBtn>
                </DialogActions>
            </Dialog>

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
                    sx={{ borderRadius: "14px", fontWeight: 900, fontSize: "0.92rem", boxShadow: "var(--shadow-xl)", minWidth: "280px", padding: "10px 16px" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </PageWrap>
    );
};

export default District;