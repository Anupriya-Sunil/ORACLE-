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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  MenuItem,
} from "@mui/material";
import {
  Add,
  Delete,
  Search,
  Close,
  ExpandLess,
  GridView,
  TuneRounded,
  Inventory2 as ProductIcon,
  Storefront as BrandIcon,
  Category as CategoryIcon,
  Image as ImageIcon,
  CurrencyRupee,
  Subject as DetailsIcon,
} from "@mui/icons-material";
import { styled, keyframes } from "@mui/material/styles";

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
  minWidth: 240,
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
  "& textarea": { color: "var(--color-text-primary)" },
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

const ActionBtn = styled(IconButton)(({ variant }) => {
  const isDelete = variant === "delete";
  return {
    width: 36,
    height: 36,
    borderRadius: "10px",
    background: isDelete ? "var(--color-error-light)" : "var(--color-success-light)",
    color: isDelete ? "var(--color-error)" : "var(--color-success)",
    border: `1.5px solid ${isDelete ? "var(--color-error)" : "var(--color-success)"}`,
    opacity: 0.85,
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

const PhotoThumb = styled("img")(() => ({
  width: 84,
  height: 56,
  objectFit: "cover",
  borderRadius: 12,
  border: "1px solid var(--color-divider)",
  boxShadow: "var(--shadow-sm)",
}));

/* ── Product Component ── */
const Product = () => {
  const [brandId, setBrandId] = useState("");
  const [brands, setBrands] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [photo, setPhoto] = useState(null);
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("1");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // ✅ View More modal
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    loadMeta();
    loadProducts();
  }, []);

  useEffect(() => setPage(0), [searchTerm]);

  const showSnackbar = (message, severity = "success") =>
    setSnackbar({ open: true, message, severity });

  const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  const loadMeta = () => {
    axios
      .get(`${API}/Brand/`)
      .then((r) => setBrands(r.data?.branddata || []))
      .catch(() => showSnackbar("Failed to load brands", "error"));

    axios
      .get(`${API}/Category/`)
      .then((r) => setCategories(r.data?.categorydata || []))
      .catch(() => showSnackbar("Failed to load categories", "error"));
  };

  const loadProducts = () => {
    setLoading(true);
    axios
      .get(`${API}/Product/`)
      .then((res) => setProducts(res.data?.productdata || []))
      .catch(() => showSnackbar("Failed to load products", "error"))
      .finally(() => setLoading(false));
  };

  const resetForm = () => {
    setBrandId("");
    setCategoryId("");
    setName("");
    setDetails("");
    setPhoto(null);
    setPrice("");
    setStatus("1");
    setShowForm(false);
  };

  const validate = () => {
    if (!brandId) return "Please select a brand";
    if (!categoryId) return "Please select a category";
    if (!name.trim()) return "Please enter product name";
    if (!price || Number(price) <= 0) return "Please enter a valid price";
    if (!details.trim()) return "Please enter product details";
    if (!photo) return "Please select product photo";
    return null;
  };

  const handlesubmit = () => {
    const err = validate();
    if (err) {
      showSnackbar(err, "error");
      return;
    }

    const Fdata = new FormData();
    Fdata.append("name", name);
    Fdata.append("details", details);
    Fdata.append("photo", photo);
    Fdata.append("price", price);
    Fdata.append("status", status);
    Fdata.append("brand_id", brandId);
    Fdata.append("category_id", categoryId);

    axios
      .post(`${API}/Product/`, Fdata, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        showSnackbar("Product created successfully!");
        resetForm();
        loadProducts();
      })
      .catch(() => showSnackbar("Failed to create product", "error"));
  };

  const handleDelete = (p) => {
    setProductToDelete(p);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (!productToDelete) return;

    axios
      .delete(`${API}/Deleteproduct/${productToDelete.id}`)
      .then(() => {
        showSnackbar("Product deleted successfully!");
        loadProducts();
      })
      .catch(() => showSnackbar("Failed to delete product", "error"))
      .finally(() => {
        setOpenDeleteDialog(false);
        setProductToDelete(null);
      });
  };

  // ✅ View More handlers
  const handleViewMore = (p) => {
    setViewProduct(p);
    setOpenViewDialog(true);
  };

  const closeViewDialog = () => {
    setOpenViewDialog(false);
    setViewProduct(null);
  };

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return products;
    return products.filter((p) => {
      const n = (p.product_name || "").toLowerCase();
      const b = (p.brand_name || "").toLowerCase();
      const c = (p.category_name || "").toLowerCase();
      const d = (p.product_details || "").toLowerCase();
      return n.includes(term) || b.includes(term) || c.includes(term) || d.includes(term);
    });
  }, [products, searchTerm]);

  const paginatedProducts = useMemo(
    () => filteredProducts.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filteredProducts, page, rowsPerPage]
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
            <Title>Product Management</Title>
            <SubTitle>Create and manage your product catalog with photos</SubTitle>
          </TitleGroup>

          <HeaderActions>
            <PrimaryBtn
              startIcon={showForm ? <ExpandLess /> : <Add />}
              onClick={() => setShowForm((s) => !s)}
            >
              {showForm ? "Hide Form" : "Add Product"}
            </PrimaryBtn>
          </HeaderActions>
        </HeroSection>

        {/* ── Stats ── */}
        <StatsRow>
          <StatCard>
            <StatIconBox>
              <ProductIcon sx={{ color: "var(--color-text-on-primary)", fontSize: "1.2rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{products.length}</StatValue>
              <StatLabel>Total Products</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox
              sx={{ background: "linear-gradient(135deg, var(--color-success) 0%, #20c997 100%)" }}
            >
              <Search sx={{ color: "var(--color-text-on-primary)", fontSize: "1.2rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{filteredProducts.length}</StatValue>
              <StatLabel>Showing</StatLabel>
            </Box>
          </StatCard>
        </StatsRow>

        {/* ── Form ── */}
        <Collapse in={showForm} timeout={300}>
          <FormPanel>
            <FormHeader>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "10px",
                    background:
                      "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Add sx={{ color: "var(--color-text-on-primary)", fontSize: "1rem" }} />
                </Box>
                <Typography sx={{ fontWeight: 900, color: "var(--color-text-primary)", fontSize: "1rem" }}>
                  Create New Product
                </Typography>
                <Chip
                  label="New"
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: "0.7rem",
                    fontWeight: 900,
                    background: "var(--color-primary-light)",
                    color: "var(--color-primary)",
                    border: "1px solid var(--color-primary)",
                  }}
                />
              </Box>

              <IconButton
                size="small"
                onClick={resetForm}
                sx={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-divider)",
                  "&:hover": { background: "var(--color-error-light)", color: "var(--color-error)" },
                }}
              >
                <Close fontSize="small" />
              </IconButton>
            </FormHeader>

            <FormBody>
              <StyledInput
                size="small"
                select
                label="Brand"
                value={brandId}
                onChange={(e) => setBrandId(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BrandIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="">---- select your Brand ----</MenuItem>
                {brands.map((b) => (
                  <MenuItem key={b.id} value={b.id}>
                    {b.brand_name}
                  </MenuItem>
                ))}
              </StyledInput>

              <StyledInput
                size="small"
                select
                label="Category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CategoryIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="">---- select your Category ----</MenuItem>
                {categories.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.category_name}
                  </MenuItem>
                ))}
              </StyledInput>

              <StyledInput
                size="small"
                label="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter product name..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ProductIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <StyledInput
                size="small"
                label="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter product price..."
                inputProps={{ inputMode: "numeric" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CurrencyRupee sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <StyledInput
                size="small"
                label="Details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Enter product description..."
                multiline
                minRows={3}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <DetailsIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <StyledInput
                size="small"
                select
                label="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <TuneRounded sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="1">Active</MenuItem>
                <MenuItem value="0">Inactive</MenuItem>
              </StyledInput>

              {/* File input styled */}
              <Box sx={{ flex: "1", minWidth: 240 }}>
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: "0.78rem",
                    color: "var(--color-text-secondary)",
                    mb: 0.6,
                  }}
                >
                  Product Photo
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    padding: "10px 12px",
                    borderRadius: "14px",
                    background: "var(--color-bg)",
                    border: "1.5px solid var(--color-input-border)",
                    transition: "all 0.22s ease",
                    "&:hover": { borderColor: "var(--color-primary)" },
                  }}
                >
                  <ImageIcon sx={{ color: "var(--color-primary)" }} />
                  <Typography
                    sx={{
                      flex: 1,
                      fontWeight: 800,
                      color: photo ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      fontSize: "0.92rem",
                    }}
                    title={photo?.name}
                  >
                    {photo?.name || "Choose an image file..."}
                  </Typography>

                  <Button
                    component="label"
                    variant="outlined"
                    sx={{
                      borderRadius: "12px",
                      fontWeight: 900,
                      textTransform: "none",
                      borderWidth: "1.5px",
                      borderColor: "var(--color-primary)",
                      color: "var(--color-primary)",
                      "&:hover": { borderColor: "var(--color-primary)", background: "var(--color-primary-light)" },
                    }}
                  >
                    Browse
                    <input
                      hidden
                      type="file"
                      accept="image/*"
                      onChange={(e) => setPhoto(e.target.files?.[0] || null)}
                    />
                  </Button>
                </Box>
              </Box>

              <Box sx={{ display: "flex", gap: 8 }}>
                <PrimaryBtn onClick={handlesubmit} startIcon={<Add />} sx={{ minWidth: 140 }}>
                  Save Product
                </PrimaryBtn>

                {(name || details || price || brandId || categoryId || photo) && (
                  <GhostBtn
                    variant="outlined"
                    onClick={resetForm}
                    startIcon={<Close />}
                    sx={{
                      borderColor: "var(--color-error)",
                      borderWidth: "1.5px",
                      color: "var(--color-error)",
                      "&:hover": { borderColor: "var(--color-error)", background: "var(--color-error-light)" },
                    }}
                  >
                    Clear
                  </GhostBtn>
                )}
              </Box>
            </FormBody>
          </FormPanel>
        </Collapse>

        {/* ── Search ── */}
        <SearchWrap>
          <SearchField
            placeholder="Search by product / brand / category..."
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
                Product Records
              </Typography>
            </Box>

            <Chip
              label={`${filteredProducts.length} of ${products.length}`}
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
                  <ProductIcon sx={{ fontSize: "1.2rem", color: "var(--color-primary)" }} />
                </Box>
              </Box>
              <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 800, fontSize: "0.92rem" }}>
                Loading products...
              </Typography>
            </Box>
          ) : (
            <>
              <TableContainer>
                <Table sx={{ width: "100%", tableLayout: "fixed" }}>
                  <StyledTableHead>
                    <TableRow>
                      <TableCell width="80" align="center">#</TableCell>
                      <TableCell width="220">Product</TableCell>
                     
                      <TableCell width="130" align="center">Photo</TableCell>
                      <TableCell width="180" align="center">Action</TableCell>
                    </TableRow>
                  </StyledTableHead>

                  <TableBody>
                    {paginatedProducts.length === 0 ? (
                      <TableRow>
                        <Cell colSpan={8}>
                          <EmptyState>
                            <EmptyIconRing>
                              <ProductIcon sx={{ fontSize: "2rem", color: "var(--color-primary)" }} />
                            </EmptyIconRing>
                            <Typography sx={{ fontWeight: 900, color: "var(--color-text-primary)", fontSize: "1rem" }}>
                              No products found
                            </Typography>
                            <Typography sx={{ color: "var(--color-text-secondary)", fontSize: "0.88rem" }}>
                              {searchTerm ? `No results for "${searchTerm}"` : "Click 'Add Product' to get started."}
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
                      paginatedProducts.map((p, index) => (
                        <StyledRow key={p.id} idx={index}>
                          <Cell align="center">
                            <IDPill>{page * rowsPerPage + index + 1}</IDPill>
                          </Cell>

                          <Cell>
                            <BadgePill title={p.product_name}>
                              <ProductIcon sx={{ fontSize: "1rem", color: "var(--color-primary)" }} />
                              <span>{p.product_name}</span>
                            </BadgePill>
                          </Cell>

                          {/* ✅ show only 2 lines here */}
                          
                        

                        

                          <Cell align="center">
                            {p.product_photo ? (
                              <Tooltip title="View photo" arrow>
                                <Box
                                  component="a"
                                  href={`${API}/${p.product_photo}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  sx={{ display: "inline-flex" }}
                                >
                                  <PhotoThumb src={`${API}/${p.product_photo}`} alt={p.product_name} />
                                </Box>
                              </Tooltip>
                            ) : (
                              <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 800, fontSize: "0.85rem" }}>
                                —
                              </Typography>
                            )}
                          </Cell>

                          {/* ✅ Action: View More + Delete */}
                          <Cell align="center">
                            <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() => handleViewMore(p)}
                                sx={{
                                  borderRadius: "12px",
                                  fontWeight: 900,
                                  textTransform: "none",
                                  borderWidth: "1.5px",
                                }}
                              >
                                View More
                              </Button>

                              <Tooltip title="Delete Product" arrow>
                                <ActionBtn variant="delete" onClick={() => handleDelete(p)}>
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

              <Box sx={{ borderTop: "1px solid var(--color-divider)", background: "var(--color-surface-elevated)" }}>
                <TablePagination
                  rowsPerPageOptions={[5, 10, 25, 50]}
                  component="div"
                  count={filteredProducts.length}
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
        <Box
          sx={{
            background: "var(--color-error-light)",
            padding: "20px 24px 16px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            borderBottom: "1px solid var(--color-error)",
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "12px",
              background: "var(--color-error)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Delete sx={{ color: "#fff", fontSize: "1.2rem" }} />
          </Box>
          <DialogTitle sx={{ p: 0, fontWeight: 950, fontSize: "1.15rem", color: "var(--color-error)" }}>
            Delete Product
          </DialogTitle>
        </Box>

        <DialogContent sx={{ pt: 2.5, pb: 1 }}>
          <DialogContentText sx={{ color: "var(--color-text-secondary)", fontSize: "0.95rem", lineHeight: 1.7, fontWeight: 600 }}>
            Are you sure you want to delete{" "}
            <strong style={{ color: "var(--color-error)", fontWeight: 950 }}>
              "{productToDelete?.product_name}"
            </strong>
            ? This action is permanent and cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 8 }}>
          <GhostBtn
            onClick={() => setOpenDeleteDialog(false)}
            sx={{ color: "var(--color-text-secondary)", "&:hover": { background: "var(--color-divider)" } }}
          >
            Cancel
          </GhostBtn>
          <PrimaryBtn
            onClick={confirmDelete}
            startIcon={<Delete />}
            sx={{
              background: "linear-gradient(135deg, var(--color-error) 0%, #c82333 100%)",
              boxShadow: "0 6px 18px rgba(220,53,69,0.28)",
              "&:hover": { boxShadow: "0 10px 24px rgba(220,53,69,0.38)" },
            }}
          >
            Delete Product
          </PrimaryBtn>
        </DialogActions>
      </Dialog>

      {/* ── ✅ View More Dialog ── */}
      <Dialog
        open={openViewDialog}
        onClose={closeViewDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "20px",
            background: "var(--color-surface)",
            border: "1px solid var(--color-divider)",
            boxShadow: "var(--shadow-xl)",
            overflow: "hidden",
          },
        }}
      >
        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background:
              "linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent-light) 100%)",
            borderBottom: "1px solid var(--color-divider)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "12px",
                background:
                  "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ProductIcon sx={{ color: "#fff" }} />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 950, fontSize: "1.05rem" }}>
                Product Details
              </Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--color-text-secondary)" }}>
                Full information in one place
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={closeViewDialog}
            sx={{
              borderRadius: "12px",
              border: "1px solid var(--color-divider)",
              background: "var(--color-surface)",
            }}
          >
            <Close />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 2.5 }}>
          {!viewProduct ? null : (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
                gap: 2,
              }}
            >
              {/* Left */}
              <Paper
                sx={{
                  borderRadius: "18px",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-divider)",
                  boxShadow: "var(--shadow-sm)",
                  p: 2,
                }}
              >
                <Typography sx={{ fontWeight: 950, fontSize: "1.15rem", mb: 1 }}>
                  {viewProduct.product_name}
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 1.5 }}>
                  <Chip
                    label={viewProduct.brand_name}
                    sx={{
                      fontWeight: 900,
                      borderRadius: "12px",
                      background: "var(--color-primary-light)",
                      border: "1.5px solid var(--color-primary)",
                    }}
                  />
                  <Chip
                    label={viewProduct.category_name}
                    sx={{
                      fontWeight: 900,
                      borderRadius: "12px",
                      background: "var(--color-accent-light)",
                      border: "1.5px solid var(--color-accent)",
                    }}
                  />
                  {typeof viewProduct.product_status !== "undefined" && (
                    <Chip
                      label={String(viewProduct.product_status) === "1" ? "Active" : "Inactive"}
                      sx={{
                        fontWeight: 900,
                        borderRadius: "12px",
                        background:
                          String(viewProduct.product_status) === "1"
                            ? "var(--color-success-light)"
                            : "var(--color-error-light)",
                        border: `1.5px solid ${
                          String(viewProduct.product_status) === "1"
                            ? "var(--color-success)"
                            : "var(--color-error)"
                        }`,
                        color:
                          String(viewProduct.product_status) === "1"
                            ? "var(--color-success)"
                            : "var(--color-error)",
                      }}
                    />
                  )}
                </Box>

                <Paper
                  sx={{
                    p: 1.5,
                    borderRadius: "16px",
                    background: "var(--color-bg)",
                    border: "1px solid var(--color-divider)",
                    mb: 1.5,
                  }}
                >
                  <Typography sx={{ fontWeight: 900, color: "var(--color-text-secondary)", fontSize: "0.82rem", mb: 0.6 }}>
                    Description
                  </Typography>
                  <Typography sx={{ fontWeight: 650, color: "var(--color-text-primary)", lineHeight: 1.7 }}>
                    {viewProduct.product_details}
                  </Typography>
                </Paper>

                <Box sx={{ display: "flex", gap: 1.2, flexWrap: "wrap" }}>
                  <Paper
                    sx={{
                      flex: "1 1 180px",
                      p: 1.5,
                      borderRadius: "16px",
                      background: "var(--color-bg)",
                      border: "1px solid var(--color-divider)",
                    }}
                  >
                    <Typography sx={{ fontWeight: 900, fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>
                      Price
                    </Typography>
                    <Typography sx={{ fontWeight: 950, fontSize: "1.1rem" }}>
                      ₹ {viewProduct.product_price}
                    </Typography>
                  </Paper>

                  <Paper
                    sx={{
                      flex: "1 1 180px",
                      p: 1.5,
                      borderRadius: "16px",
                      background: "var(--color-bg)",
                      border: "1px solid var(--color-divider)",
                    }}
                  >
                    <Typography sx={{ fontWeight: 900, fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>
                      ID
                    </Typography>
                    <Typography sx={{ fontWeight: 950, fontSize: "1.05rem" }}>
                      #{viewProduct.id}
                    </Typography>
                  </Paper>
                </Box>
              </Paper>

              {/* Right */}
              <Paper
                sx={{
                  borderRadius: "18px",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-divider)",
                  boxShadow: "var(--shadow-sm)",
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.2,
                }}
              >
                <Typography sx={{ fontWeight: 950, fontSize: "0.95rem" }}>
                  Product Photo
                </Typography>

                <Box
                  sx={{
                    width: "100%",
                    borderRadius: "16px",
                    overflow: "hidden",
                    border: "1px solid var(--color-divider)",
                    background: "var(--color-bg)",
                    minHeight: 240,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {viewProduct.product_photo ? (
                    <img
                      src={`${API}/${viewProduct.product_photo}`}
                      alt={viewProduct.product_name}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  ) : (
                    <Typography sx={{ fontWeight: 800, color: "var(--color-text-secondary)" }}>
                      No image
                    </Typography>
                  )}
                </Box>

                {viewProduct.product_photo && (
                  <Button
                    component="a"
                    href={`${API}/${viewProduct.product_photo}`}
                    target="_blank"
                    rel="noreferrer"
                    variant="outlined"
                    sx={{
                      borderRadius: "14px",
                      fontWeight: 900,
                      textTransform: "none",
                      borderWidth: "1.5px",
                    }}
                  >
                    Open Full Image
                  </Button>
                )}
              </Paper>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2, borderTop: "1px solid var(--color-divider)" }}>
          <GhostBtn
            onClick={closeViewDialog}
            sx={{ color: "var(--color-text-secondary)", "&:hover": { background: "var(--color-divider)" } }}
          >
            Close
          </GhostBtn>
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

export default Product;