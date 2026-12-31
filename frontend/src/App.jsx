import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function App() {
  const API_URL = "http://127.0.0.1:8000/api";
  const mapProjectFromAPI = (item) => ({
    apiId: item.id,
    id: item.project_id,
    name: item.project_name,
    department: item.department,
    status: item.status,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
  });
  

  const [activePage, setActivePage] = useState("Overview");
  const [qualityInspections, setQualityInspections] = useState([]);
  const [qualityLoading, setQualityLoading] = useState(true);
  const [qualityError, setQualityError] = useState("");

  const [showQualityForm, setShowQualityForm] = useState(false);
  const [qualityProduct, setQualityProduct] = useState("");
  const [inspectedQty, setInspectedQty] = useState("");
  const [passedQty, setPassedQty] = useState("");
  const [editingQualityId, setEditingQualityId] = useState(null);

  const [qualitySearch, setQualitySearch] = useState("");
  const [qualityFilter, setQualityFilter] = useState("All");
  const [qualitySort, setQualitySort] = useState("default");

  const mapQualityFromAPI = (item) => ({
    apiId: item.id,
    id: item.inspection_id,
    productName: item.product_name,
    inspectedQuantity: item.inspected_quantity,
    passedQuantity: item.passed_quantity,
    rejectedQuantity: item.rejected_quantity,
    status: item.status,
    createdAt: item.inspected_at,
  });

  useEffect(() => {
    const fetchQualityInspections = async () => {
      try {
        const response = await fetch(
          `${API_URL}/quality-inspections/`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch quality inspections.");
        }

        const data = await response.json();

        setQualityInspections(
          data.map(mapQualityFromAPI)
        );
      } catch (error) {
        setQualityError(error.message);
        console.error("Quality API Error:", error);
      } finally {
        setQualityLoading(false);
      }
    };

    fetchQualityInspections();
  }, []);
  const [inventoryItems, setInventoryItems] = useState([]);
  const [inventoryLoading, setInventoryLoading] = useState(true);
  const [inventoryError, setInventoryError] = useState("");

  const [showInventoryForm, setShowInventoryForm] = useState(false);
  const [inventoryName, setInventoryName] = useState("");
  const [inventoryQuantity, setInventoryQuantity] = useState("");
  const [inventoryUnit, setInventoryUnit] = useState("");
  const [inventoryReorder, setInventoryReorder] = useState("");
  const [editingInventoryId, setEditingInventoryId] = useState(null);
  const [inventorySearch, setInventorySearch] = useState("");
  const [inventoryFilter, setInventoryFilter] = useState("All");
  const [inventorySort, setInventorySort] = useState("default");

  const mapInventoryFromAPI = (item) => ({
    apiId: item.id,
    id: item.item_id,
    name: item.item_name,
    quantity: item.quantity,
    unit: item.unit,
    reorderLevel: item.reorder_level,
    updatedAt: item.updated_at,
  });

  useEffect(() => {
    const fetchInventoryItems = async () => {
      try {
        const response = await fetch(
          `${API_URL}/inventory-items/`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch inventory items.");
        }

        const data = await response.json();

        setInventoryItems(
          data.map(mapInventoryFromAPI)
        );
      } catch (error) {
        setInventoryError(error.message);
        console.error("Inventory API Error:", error);
      } finally {
        setInventoryLoading(false);
      }
    };

    fetchInventoryItems();
  }, []);
  // SUPPLY CHAIN STATE

  const [suppliers, setSuppliers] = useState([]);
  const [suppliersLoading, setSuppliersLoading] = useState(true);
  const [suppliersError, setSuppliersError] = useState("");

  const mapSupplierFromAPI = (item) => ({
    apiId: item.id,
    id: item.supplier_id,
    name: item.supplier_name,
    contact: item.phone,
    location: item.location,
  });

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await fetch(`${API_URL}/suppliers/`);

        if (!response.ok) {
          throw new Error("Failed to fetch suppliers.");
        }

        const data = await response.json();

        setSuppliers(data.map(mapSupplierFromAPI));
      } catch (error) {
        setSuppliersError(error.message);
        console.error("Suppliers API Error:", error);
      } finally {
        setSuppliersLoading(false);
      }
    };

    fetchSuppliers();
  }, []);

  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [purchaseOrdersLoading, setPurchaseOrdersLoading] = useState(true);
  const [purchaseOrdersError, setPurchaseOrdersError] = useState("");

  const mapPurchaseOrderFromAPI = (item) => ({
    apiId: item.id,
    id: item.order_id,
    supplierApiId: item.supplier,
    supplier: item.supplier_name,
    material: item.material_name,
    quantity: item.quantity,
    orderDate: item.order_date,
    expectedDate: item.expected_delivery_date,
    status: item.status,
  });

  useEffect(() => {
    const fetchPurchaseOrders = async () => {
      try {
        const response = await fetch(
          `${API_URL}/purchase-orders/`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch purchase orders.");
        }

        const data = await response.json();

        setPurchaseOrders(
          data.map(mapPurchaseOrderFromAPI)
        );
      } catch (error) {
        setPurchaseOrdersError(error.message);
        console.error("Purchase Orders API Error:", error);
      } finally {
        setPurchaseOrdersLoading(false);
      }
    };

    fetchPurchaseOrders();
  }, []);
  const [showPOForm, setShowPOForm] = useState(false);
  const [poSupplier, setPoSupplier] = useState("");
  const [poMaterial, setPoMaterial] = useState("");
  const [poQuantity, setPoQuantity] = useState("");
  const [poOrderDate, setPoOrderDate] = useState("");
  const [poExpectedDate, setPoExpectedDate] = useState("");
  const [poStatus, setPoStatus] = useState("Pending");
  const [editingPOId, setEditingPOId] = useState(null);

  const [poSearch, setPoSearch] = useState("");
  const [poFilter, setPoFilter] = useState("All");
  const [poSort, setPoSort] = useState("default");

  const [showForm, setShowForm] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [sortOption, setSortOption] = useState("id");
  const [showProductionForm, setShowProductionForm] =
    useState(false);
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [productName, setProductName] = useState("");
  const [productionSearch, setProductionSearch] = useState("");
  const [productionStatusFilter, setProductionStatusFilter] =
    useState("All");
  const [productionSort, setProductionSort] = useState("default");

  const [orderQuantity, setOrderQuantity] = useState("");

  const [orderStatus, setOrderStatus] = useState("");
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");

  const menuItems = [
    "Overview",
    "Projects",
    "Production",
    "Quality",
    "Inventory",
    "Supply Chain",
    "Reports & Analytics"
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_URL}/projects/`);

        if (!response.ok) {
          throw new Error("Failed to fetch projects from Django.");
        }

        const data = await response.json();
        setProjects(data.map(mapProjectFromAPI));
      } catch (error) {
        setProjectsError(error.message);
        console.error("Projects API Error:", error);
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const [productionOrders, setProductionOrders] = useState([]);
  const [productionLoading, setProductionLoading] = useState(true);
  const [productionError, setProductionError] = useState("");

  const mapProductionFromAPI = (item) => ({
    apiId: item.id,
    id: item.order_id,
    productName: item.product_name,
    quantity: item.quantity,
    status: item.status,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
  });

  useEffect(() => {
    const fetchProductionOrders = async () => {
      try {
        const response = await fetch(
          `${API_URL}/production-orders/`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch production orders.");
        }

        const data = await response.json();

        setProductionOrders(
          data.map(mapProductionFromAPI)
        );
      } catch (error) {
        setProductionError(error.message);
        console.error("Production API Error:", error);
      } finally {
        setProductionLoading(false);
      }
    };

    fetchProductionOrders();
  }, []);
  const downloadManufacturingReport = () => {
    const rows = [
      ["Module", "ID", "Name / Description", "Quantity", "Status"],

      ...projects.map((item) => [
        "Projects", item.id, item.name, "", item.status,
      ]),

      ...productionOrders.map((item) => [
        "Production", item.id, item.productName,
        item.quantity, item.status,
      ]),

      ...qualityInspections.map((item) => [
        "Quality", item.id, item.productName,
        item.inspectedQuantity, item.status,
      ]),

      ...inventoryItems.map((item) => [
        "Inventory", item.id, item.name,
        item.quantity, item.unit,
      ]),

      ...purchaseOrders.map((item) => [
        "Supply Chain", item.id, item.material,
        item.quantity, item.status,
      ]),

      ...suppliers.map((item) => [
        "Suppliers", item.id, item.name,
        "", item.location,
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "FactoryIQ_Manufacturing_Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };
  const chartColors = {
    Completed: "#22c55e",
    Delivered: "#22c55e",
    Passed: "#22c55e",
    Pending: "#f59e0b",
    "In Progress": "#38bdf8",
    Ordered: "#38bdf8",
    Rejected: "#ef4444",
  };

  const projectChartData = [
    {
      name: "Completed",
      value: projects.filter(
        (item) => item.status === "Completed"
      ).length,
    },
    {
      name: "Pending",
      value: projects.filter(
        (item) => item.status === "Pending"
      ).length,
    },
    {
      name: "In Progress",
      value: projects.filter(
        (item) => item.status === "In Progress"
      ).length,
    },
  ];

  const productionChartData = [
    {
      name: "Completed",
      value: productionOrders.filter(
        (item) => item.status === "Completed"
      ).length,
    },
    {
      name: "Pending",
      value: productionOrders.filter(
        (item) => item.status === "Pending"
      ).length,
    },
    {
      name: "In Progress",
      value: productionOrders.filter(
        (item) => item.status === "In Progress"
      ).length,
    },
  ];

  const qualityChartData = [
    {
      name: "Passed",
      value: qualityInspections.reduce(
        (total, item) => total + item.passedQuantity,
        0
      ),
    },
    {
      name: "Rejected",
      value: qualityInspections.reduce(
        (total, item) => total + item.rejectedQuantity,
        0
      ),
    },
  ];

  const purchaseOrderChartData = [
    {
      name: "Delivered",
      value: purchaseOrders.filter(
        (item) => item.status === "Delivered"
      ).length,
    },
    {
      name: "Pending",
      value: purchaseOrders.filter(
        (item) => item.status === "Pending"
      ).length,
    },
    {
      name: "Ordered",
      value: purchaseOrders.filter(
        (item) => item.status === "Ordered"
      ).length,
    },
  ];
  const totalProductionQuantity = productionOrders.reduce(
    (total, order) => total + order.quantity,
    0
  );
  const completedProductionQuantity = productionOrders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + order.quantity, 0);

  const pendingProductionQuantity = productionOrders
    .filter((order) => order.status === "Pending")
    .reduce((total, order) => total + order.quantity, 0);

  const inProgressProductionQuantity = productionOrders
    .filter((order) => order.status === "In Progress")
    .reduce((total, order) => total + order.quantity, 0);

  const isQuantityBalanced =
    completedProductionQuantity +
    pendingProductionQuantity +
    inProgressProductionQuantity === totalProductionQuantity;

  const pendingOrderPercentage = productionOrders.length
    ? Math.round(
      (productionOrders.filter(
        (order) => order.status === "Pending"
      ).length / productionOrders.length) * 100
    )
    : 0;

  const averageProductionQuantity = productionOrders.length
    ? Math.round(
      totalProductionQuantity / productionOrders.length
    )
    : 0;

  const quantityCompletion = totalProductionQuantity
    ? Math.round(
      (completedProductionQuantity / totalProductionQuantity) * 100
    )
    : 0;
  const completedOrders = productionOrders.filter(
    (order) => order.status === "Completed"
  ).length;
  const filteredProductionOrders = productionOrders.filter(
    (order) => {
      const searchValue = productionSearch
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();

      const matchesSearch =
        order.productName.toLowerCase().includes(searchValue) ||
        order.id.toLowerCase().includes(searchValue);

      const matchesStatus =
        productionStatusFilter === "All" ||
        order.status === productionStatusFilter;

      return matchesSearch && matchesStatus;
    }
  );
  const sortedProductionOrders = [...filteredProductionOrders].sort(
    (a, b) => {
      switch (productionSort) {
        case "name-asc":
          return a.productName.localeCompare(b.productName);

        case "name-desc":
          return b.productName.localeCompare(a.productName);

        case "quantity-high":
          return b.quantity - a.quantity;

        case "quantity-low":
          return a.quantity - b.quantity;

        default:
          return a.id.localeCompare(b.id);
      }
    }
  );

  const productionCompletion = productionOrders.length
    ? Math.round(
      (completedOrders / productionOrders.length) * 100
    )
    : 0;
  function handleEditProductionOrder(order) {
    setEditingOrderId(order.id);
    setProductName(order.productName);
    setOrderQuantity(String(order.quantity));
    setOrderStatus(order.status);
    setShowProductionForm(true);
  }
  async function handleDeleteProductionOrder(orderId) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this production order?"
    );

    if (!confirmDelete) {
      return;
    }

    if (productionOrders.length === 1) {
      alert("At least one production order must remain.");
      return;
    }

    const orderToDelete = productionOrders.find(
      (order) => order.id === orderId
    );

    if (!orderToDelete) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/production-orders/${orderToDelete.apiId}/`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete production order from Django.");
      }

      setProductionOrders((previousOrders) =>
        previousOrders.filter((order) => order.id !== orderId)
      );

      alert("Production order deleted successfully!");
    } catch (error) {
      console.error("Production Delete Error:", error);
      alert("Failed to delete production order: " + error.message);
    }
  }
  async function handleSaveProductionOrder(event) {
    event.preventDefault();

    if (
      !productName.trim() ||
      !orderQuantity ||
      !orderStatus
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (Number(orderQuantity) <= 0) {
      alert("Quantity must be greater than zero.");
      return;
    }

    if (!Number.isSafeInteger(Number(orderQuantity))) {
      alert("Quantity must be a valid whole number.");
      return;
    }

    const normalizedProductName = productName
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();

    const isDuplicate = productionOrders.some(
      (order) =>
        order.id !== editingOrderId &&
        order.productName
          .trim()
          .replace(/\s+/g, " ")
          .toLowerCase() === normalizedProductName
    );

    if (isDuplicate) {
      alert("This product already has a production order.");
      return;
    }

    try {
      let response;

      if (editingOrderId !== null) {
        const existingOrder = productionOrders.find(
          (order) => order.id === editingOrderId
        );

        response = await fetch(
          `${API_URL}/production-orders/${existingOrder.apiId}/`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              product_name: productName.trim().replace(/\s+/g, " "),
              quantity: Number(orderQuantity),
              status: orderStatus,
            }),
          }
        );
      } else {
        let nextId = 1;

        while (
          productionOrders.some(
            (order) =>
              order.id === `ORD-${String(nextId).padStart(3, "0")}`
          )
        ) {
          nextId++;
        }

        response = await fetch(
          `${API_URL}/production-orders/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              order_id: `ORD-${String(nextId).padStart(3, "0")}`,
              product_name: productName.trim().replace(/\s+/g, " "),
              quantity: Number(orderQuantity),
              status: orderStatus,
            }),
          }
        );
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(JSON.stringify(errorData));
      }

      const savedOrder = await response.json();
      const mappedOrder = mapProductionFromAPI(savedOrder);

      if (editingOrderId !== null) {
        setProductionOrders((previousOrders) =>
          previousOrders.map((order) =>
            order.id === editingOrderId ? mappedOrder : order
          )
        );
      } else {
        setProductionOrders((previousOrders) => [
          ...previousOrders,
          mappedOrder,
        ]);
      }

      setProductName("");
      setOrderQuantity("");
      setOrderStatus("");
      setEditingOrderId(null);
      setShowProductionForm(false);

      alert(
        editingOrderId !== null
          ? "Production order updated successfully!"
          : "Production order added successfully!"
      );
    } catch (error) {
      console.error("Production Save Error:", error);
      alert("Failed to save production order: " + error.message);
    }
  }
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      project.status === statusFilter;

    const matchesDepartment =
      departmentFilter === "All" ||
      project.department === departmentFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesDepartment
    );
  });
  const sortedProjects = [...filteredProjects].sort(
    (firstProject, secondProject) => {
      if (sortOption === "name-asc") {
        return firstProject.name.localeCompare(
          secondProject.name
        );
      }

      if (sortOption === "name-desc") {
        return secondProject.name.localeCompare(
          firstProject.name
        );
      }

      return firstProject.id.localeCompare(
        secondProject.id
      );
    }
  );
  const totalProjects = projects.length;

  const updatedProjectsCount = projects.filter(
    (project) => project.updatedAt
  ).length;
  const pendingProjects = projects.filter(
    (project) => project.status === "Pending"
  ).length;

  const inProgressProjects = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;
  const completionPercentage =
    totalProjects === 0
      ? 0
      : Math.round(
        (completedProjects / totalProjects) * 100
      );
  const productionCount = projects.filter(
    (project) => project.department === "Production"
  ).length;

  const qualityCount = projects.filter(
    (project) => project.department === "Quality"
  ).length;

  const supplyChainCount = projects.filter(
    (project) => project.department === "Supply Chain"
  ).length;

  const productionCompleted = projects.filter(
    (project) =>
      project.department === "Production" &&
      project.status === "Completed"
  ).length;

  const qualityCompleted = projects.filter(
    (project) =>
      project.department === "Quality" &&
      project.status === "Completed"
  ).length;

  const supplyChainCompleted = projects.filter(
    (project) =>
      project.department === "Supply Chain" &&
      project.status === "Completed"
  ).length;
  const productionPercentage =
    productionCount === 0
      ? 0
      : Math.round(
        (productionCompleted / productionCount) * 100
      );

  const qualityPercentage =
    qualityCount === 0
      ? 0
      : Math.round(
        (qualityCompleted / qualityCount) * 100
      );

  const supplyChainPercentage =
    supplyChainCount === 0
      ? 0
      : Math.round(
        (supplyChainCompleted / supplyChainCount) * 100
      );

  const maxDepartmentCount = Math.max(
    productionCount,
    qualityCount,
    supplyChainCount,
    1
  );
  function handleResetFilters() {
    setSearchTerm("");
    setStatusFilter("All");
    setDepartmentFilter("All");
  }

  async function handleAddProject(event) {
    event.preventDefault();

    if (!projectName.trim()) {
      alert("Please enter a valid project name.");
      return;
    }

    const normalizedName = projectName
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();

    const isDuplicate = projects.some(
      (project) =>
        project.name.trim().replace(/\s+/g, " ").toLowerCase() ===
        normalizedName &&
        project.id !== editingId
    );

    if (isDuplicate) {
      alert("A project with this name already exists.");
      return;
    }

    try {
      let response;

      if (editingId) {
        const existingProject = projects.find(
          (project) => project.id === editingId
        );

        response = await fetch(
          `${API_URL}/projects/${existingProject.apiId}/`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              project_name: projectName.trim().replace(/\s+/g, " "),
              department: department,
              status: status,
            }),
          }
        );
      } else {
        let nextId = 1;

        while (
          projects.some(
            (project) =>
              project.id === `PRJ-${String(nextId).padStart(3, "0")}`
          )
        ) {
          nextId++;
        }

        response = await fetch(`${API_URL}/projects/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            project_id: `PRJ-${String(nextId).padStart(3, "0")}`,
            project_name: projectName.trim().replace(/\s+/g, " "),
            department: department,
            status: status,
          }),
        });
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(JSON.stringify(errorData));
      }

      const savedProject = await response.json();
      const mappedProject = mapProjectFromAPI(savedProject);

      if (editingId) {
        setProjects((previousProjects) =>
          previousProjects.map((project) =>
            project.id === editingId ? mappedProject : project
          )
        );
      } else {
        setProjects((previousProjects) => [
          ...previousProjects,
          mappedProject,
        ]);
      }

      setProjectName("");
      setDepartment("");
      setStatus("");
      setEditingId(null);
      setShowForm(false);

      alert(
        editingId
          ? "Project updated successfully!"
          : "Project added successfully!"
      );
    } catch (error) {
      console.error("Project Save Error:", error);
      alert("Failed to save project: " + error.message);
    }
  }
  async function handleDeleteProject(id) {
    if (projects.length === 1) {
      alert("At least one project must remain.");
      return;
    }

    const isConfirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!isConfirmed) {
      return;
    }

    const projectToDelete = projects.find(
      (project) => project.id === id
    );

    if (!projectToDelete) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/projects/${projectToDelete.apiId}/`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete project from Django.");
      }

      setProjects((previousProjects) =>
        previousProjects.filter((project) => project.id !== id)
      );

      alert("Project deleted successfully!");
    } catch (error) {
      console.error("Project Delete Error:", error);
      alert("Failed to delete project: " + error.message);
    }
  }
  function handleEditProject(project) {
    setEditingId(project.id);

    setProjectName(project.name);
    setDepartment(project.department);
    setStatus(project.status);

    setShowForm(true);
  }
  function handleCancel() {
    if (editingId !== null) {
      const confirmCancel = window.confirm(
        "Are you sure you want to cancel editing?"
      );

      if (!confirmCancel) {
        return;
      }
    }
    if (
      editingId === null &&
      (projectName.trim() !== "" || department !== "" || status !== "")
    ) {
      const confirmCancel = window.confirm(
        "Are you sure you want to discard the new project?"
      );

      if (!confirmCancel) {
        return;
      }
    }
    setProjectName("");
    setDepartment("");
    setStatus("");

    setEditingId(null);
    setShowForm(false);
  }
  function handleToggleForm() {
    if (showForm) {
      handleCancel();
    } else {
      setProjectName("");
      setDepartment("");
      setStatus("");
      setEditingId(null);
      setShowForm(true);
    }
  }
  function resetQualityForm() {
    setQualityProduct("");
    setInspectedQty("");
    setPassedQty("");
    setEditingQualityId(null);
    setShowQualityForm(false);
  }

  async function handleSaveQuality(event) {
    event.preventDefault();

    const product = qualityProduct.trim().replace(/\s+/g, " ");
    const inspected = Number(inspectedQty);
    const passed = Number(passedQty);

    if (!product || inspectedQty === "" || passedQty === "") {
      alert("Please fill all fields.");
      return;
    }

    if (
      !Number.isSafeInteger(inspected) ||
      !Number.isSafeInteger(passed)
    ) {
      alert("Quantities must be valid whole numbers.");
      return;
    }

    if (inspected <= 0) {
      alert("Inspected quantity must be greater than zero.");
      return;
    }

    if (passed < 0 || passed > inspected) {
      alert("Passed quantity must be between 0 and inspected quantity.");
      return;
    }

    const rejected = inspected - passed;
    const status = rejected === 0 ? "Passed" : "Failed";

    try {
      if (editingQualityId) {
        const existingInspection = qualityInspections.find(
          (item) => item.id === editingQualityId
        );

        if (!existingInspection) return;

        const response = await fetch(
          `${API_URL}/quality-inspections/${existingInspection.apiId}/`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              product_name: product,
              inspected_quantity: inspected,
              passed_quantity: passed,
              rejected_quantity: rejected,
              status: status,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to update quality inspection.");
        }

        const data = await response.json();
        const updatedInspection = mapQualityFromAPI(data);

        setQualityInspections((previousInspections) =>
          previousInspections.map((item) =>
            item.id === editingQualityId
              ? updatedInspection
              : item
          )
        );

        alert("Quality inspection updated successfully!");
      } else {
        let nextId = 1;
        let newId = `QI-${String(nextId).padStart(3, "0")}`;

        while (qualityInspections.some((item) => item.id === newId)) {
          nextId++;
          newId = `QI-${String(nextId).padStart(3, "0")}`;
        }

        const response = await fetch(
          `${API_URL}/quality-inspections/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              inspection_id: newId,
              product_name: product,
              inspected_quantity: inspected,
              passed_quantity: passed,
              rejected_quantity: rejected,
              status: status,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to add quality inspection.");
        }

        const data = await response.json();
        const newInspection = mapQualityFromAPI(data);

        setQualityInspections((previousInspections) => [
          ...previousInspections,
          newInspection,
        ]);

        alert("Quality inspection added successfully!");
      }

      resetQualityForm();
    } catch (error) {
      console.error("Quality Save Error:", error);
      alert("Failed to save quality inspection: " + error.message);
    }
  }
  function handleEditQuality(item) {
    setQualityProduct(item.productName);
    setInspectedQty(item.inspectedQuantity);
    setPassedQty(item.passedQuantity);
    setEditingQualityId(item.id);
    setShowQualityForm(true);
  }

  async function handleDeleteQuality(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this inspection?"
    );

    if (!confirmed) return;

    const inspectionToDelete = qualityInspections.find(
      (item) => item.id === id
    );

    if (!inspectionToDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/quality-inspections/${inspectionToDelete.apiId}/`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete quality inspection.");
      }

      setQualityInspections((previousInspections) =>
        previousInspections.filter(
          (item) => item.id !== id
        )
      );

      if (editingQualityId === id) {
        resetQualityForm();
      }

      alert("Quality inspection deleted successfully!");
    } catch (error) {
      console.error("Quality Delete Error:", error);
      alert("Failed to delete quality inspection: " + error.message);
    }
  }

  const filteredQuality = qualityInspections
    .filter((item) => {
      const search = qualitySearch.trim().toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(search) ||
        item.productName.toLowerCase().includes(search);

      const matchesStatus =
        qualityFilter === "All" || item.status === qualityFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (qualitySort) {
        case "name-asc":
          return a.productName.localeCompare(b.productName);

        case "name-desc":
          return b.productName.localeCompare(a.productName);

        case "quantity-high":
          return b.inspectedQuantity - a.inspectedQuantity;

        case "quantity-low":
          return a.inspectedQuantity - b.inspectedQuantity;

        default:
          return a.id.localeCompare(b.id);
      }
    });

  const totalInspected = qualityInspections.reduce(
    (total, item) => total + item.inspectedQuantity,
    0
  );

  const totalPassed = qualityInspections.reduce(
    (total, item) => total + item.passedQuantity,
    0
  );

  const totalRejected = qualityInspections.reduce(
    (total, item) => total + item.rejectedQuantity,
    0
  );

  const passedInspections = qualityInspections.filter(
    (item) => item.status === "Passed"
  ).length;

  const failedInspections = qualityInspections.filter(
    (item) => item.status === "Failed"
  ).length;

  const qualityPassRate = totalInspected
    ? ((totalPassed / totalInspected) * 100).toFixed(1)
    : "0.0";
  function getInventoryStatus(item) {
    if (item.quantity === 0) return "Out of Stock";
    if (item.quantity <= item.reorderLevel) return "Low Stock";
    return "In Stock";
  }

  function resetInventoryForm() {
    setInventoryName("");
    setInventoryQuantity("");
    setInventoryUnit("");
    setInventoryReorder("");
    setEditingInventoryId(null);
    setShowInventoryForm(false);
  }

  async function handleSaveInventory(event) {
    event.preventDefault();

    const name = inventoryName.trim().replace(/\s+/g, " ");
    const unit = inventoryUnit.trim().replace(/\s+/g, " ");
    const quantity = Number(inventoryQuantity);
    const reorderLevel = Number(inventoryReorder);

    if (
      !name ||
      !unit ||
      inventoryQuantity === "" ||
      inventoryReorder === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (
      !Number.isSafeInteger(quantity) ||
      !Number.isSafeInteger(reorderLevel) ||
      quantity < 0 ||
      reorderLevel < 0
    ) {
      alert("Enter valid non-negative whole numbers.");
      return;
    }

    const duplicate = inventoryItems.some(
      (item) =>
        item.name.toLowerCase() === name.toLowerCase() &&
        item.id !== editingInventoryId
    );

    if (duplicate) {
      alert("Material already exists.");
      return;
    }

    try {
      if (editingInventoryId) {
        const existingItem = inventoryItems.find(
          (item) => item.id === editingInventoryId
        );

        if (!existingItem) return;

        const response = await fetch(
          `${API_URL}/inventory-items/${existingItem.apiId}/`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              item_name: name,
              quantity: quantity,
              unit: unit,
              reorder_level: reorderLevel,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to update material.");
        }

        const data = await response.json();
        const updatedItem = mapInventoryFromAPI(data);

        setInventoryItems((previousItems) =>
          previousItems.map((item) =>
            item.id === editingInventoryId
              ? updatedItem
              : item
          )
        );

        alert("Material updated successfully!");
      } else {
        let nextId = 1;
        let newId = `INV-${String(nextId).padStart(3, "0")}`;

        while (inventoryItems.some((item) => item.id === newId)) {
          nextId++;
          newId = `INV-${String(nextId).padStart(3, "0")}`;
        }

        const response = await fetch(
          `${API_URL}/inventory-items/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              item_id: newId,
              item_name: name,
              quantity: quantity,
              unit: unit,
              reorder_level: reorderLevel,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to add material.");
        }

        const data = await response.json();
        const newItem = mapInventoryFromAPI(data);

        setInventoryItems((previousItems) => [
          ...previousItems,
          newItem,
        ]);

        alert("Material added successfully!");
      }

      resetInventoryForm();
    } catch (error) {
      console.error("Inventory Save Error:", error);
      alert("Failed to save material: " + error.message);
    }
  }

  function handleEditInventory(item) {
    setInventoryName(item.name);
    setInventoryQuantity(item.quantity);
    setInventoryUnit(item.unit);
    setInventoryReorder(item.reorderLevel);
    setEditingInventoryId(item.id);
    setShowInventoryForm(true);
  }

  async function handleDeleteInventory(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this material?"
    );

    if (!confirmed) return;

    const itemToDelete = inventoryItems.find(
      (item) => item.id === id
    );

    if (!itemToDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/inventory-items/${itemToDelete.apiId}/`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete material.");
      }

      setInventoryItems((previousItems) =>
        previousItems.filter((item) => item.id !== id)
      );

      if (editingInventoryId === id) {
        resetInventoryForm();
      }

      alert("Material deleted successfully!");
    } catch (error) {
      console.error("Inventory Delete Error:", error);
      alert("Failed to delete material: " + error.message);
    }
  }

  function resetInventoryFilters() {
    setInventorySearch("");
    setInventoryFilter("All");
    setInventorySort("default");
  }

  const filteredInventory = inventoryItems
    .filter(item => {
      const search = inventorySearch.trim().toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(search) ||
        item.name.toLowerCase().includes(search);

      const matchesStatus =
        inventoryFilter === "All" ||
        getInventoryStatus(item) === inventoryFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (inventorySort) {
        case "name-asc":
          return a.name.localeCompare(b.name);

        case "name-desc":
          return b.name.localeCompare(a.name);

        case "quantity-high":
          return b.quantity - a.quantity;

        case "quantity-low":
          return a.quantity - b.quantity;

        default:
          return a.id.localeCompare(b.id);
      }
    });

  const inStockCount = inventoryItems.filter(
    item => getInventoryStatus(item) === "In Stock"
  ).length;

  const lowStockCount = inventoryItems.filter(
    item => getInventoryStatus(item) === "Low Stock"
  ).length;

  const outOfStockCount = inventoryItems.filter(
    item => getInventoryStatus(item) === "Out of Stock"
  ).length;

  const reorderRequired = lowStockCount + outOfStockCount;
  // SUPPLY CHAIN FUNCTIONS

  function resetPOForm() {
    setPoSupplier("");
    setPoMaterial("");
    setPoQuantity("");
    setPoOrderDate("");
    setPoExpectedDate("");
    setPoStatus("Pending");
    setEditingPOId(null);
    setShowPOForm(false);
  }

  async function handleSavePO(event) {
    event.preventDefault();

    const material = poMaterial.trim().replace(/\s+/g, " ");
    const quantity = Number(poQuantity);

    if (
      !poSupplier ||
      !material ||
      poQuantity === "" ||
      !poOrderDate ||
      !poExpectedDate
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
      alert("Quantity must be a positive whole number.");
      return;
    }

    if (poExpectedDate < poOrderDate) {
      alert("Expected delivery date cannot be before order date.");
      return;
    }

    const selectedSupplier = suppliers.find(
      (supplier) => supplier.name === poSupplier
    );

    if (!selectedSupplier) {
      alert("Please select a valid supplier.");
      return;
    }

    try {
      if (editingPOId) {
        const existingOrder = purchaseOrders.find(
          (order) => order.id === editingPOId
        );

        if (!existingOrder) return;

        const response = await fetch(
          `${API_URL}/purchase-orders/${existingOrder.apiId}/`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              supplier: selectedSupplier.apiId,
              material_name: material,
              quantity: quantity,
              order_date: poOrderDate,
              expected_delivery_date: poExpectedDate,
              status: poStatus,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to update purchase order.");
        }

        const data = await response.json();
        const updatedOrder = mapPurchaseOrderFromAPI(data);

        setPurchaseOrders((previousOrders) =>
          previousOrders.map((order) =>
            order.id === editingPOId ? updatedOrder : order
          )
        );

        alert("Purchase order updated successfully!");
      } else {
        let nextId = 1;
        let newId = `PO-${String(nextId).padStart(3, "0")}`;

        while (purchaseOrders.some((order) => order.id === newId)) {
          nextId++;
          newId = `PO-${String(nextId).padStart(3, "0")}`;
        }

        const response = await fetch(
          `${API_URL}/purchase-orders/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              order_id: newId,
              supplier: selectedSupplier.apiId,
              material_name: material,
              quantity: quantity,
              order_date: poOrderDate,
              expected_delivery_date: poExpectedDate,
              status: poStatus,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to add purchase order.");
        }

        const data = await response.json();
        const newOrder = mapPurchaseOrderFromAPI(data);

        setPurchaseOrders((previousOrders) => [
          ...previousOrders,
          newOrder,
        ]);

        alert("Purchase order added successfully!");
      }

      resetPOForm();
    } catch (error) {
      console.error("Purchase Order Save Error:", error);
      alert("Failed to save purchase order: " + error.message);
    }
  }
  function handleEditPO(order) {
    setPoSupplier(order.supplier);
    setPoMaterial(order.material);
    setPoQuantity(order.quantity);
    setPoOrderDate(order.orderDate);
    setPoExpectedDate(order.expectedDate);
    setPoStatus(order.status);
    setEditingPOId(order.id);
    setShowPOForm(true);
  }

  async function handleDeletePO(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this purchase order?"
    );

    if (!confirmed) return;

    const orderToDelete = purchaseOrders.find(
      (order) => order.id === id
    );

    if (!orderToDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/purchase-orders/${orderToDelete.apiId}/`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete purchase order.");
      }

      setPurchaseOrders((previousOrders) =>
        previousOrders.filter((order) => order.id !== id)
      );

      if (editingPOId === id) {
        resetPOForm();
      }

      alert("Purchase order deleted successfully!");
    } catch (error) {
      console.error("Purchase Order Delete Error:", error);
      alert("Failed to delete purchase order: " + error.message);
    }
  }

  function resetPOFilters() {
    setPoSearch("");
    setPoFilter("All");
    setPoSort("default");
  }

  const filteredPOs = purchaseOrders
    .filter(order => {
      const search = poSearch.trim().toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(search) ||
        order.supplier.toLowerCase().includes(search) ||
        order.material.toLowerCase().includes(search);

      const matchesStatus =
        poFilter === "All" || order.status === poFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (poSort) {
        case "quantity-high":
          return b.quantity - a.quantity;

        case "quantity-low":
          return a.quantity - b.quantity;

        case "date-new":
          return b.orderDate.localeCompare(a.orderDate);

        case "date-old":
          return a.orderDate.localeCompare(b.orderDate);

        default:
          return a.id.localeCompare(b.id);
      }
    });

  const pendingPOs = purchaseOrders.filter(
    order => order.status === "Pending"
  ).length;

  const orderedPOs = purchaseOrders.filter(
    order => order.status === "Ordered"
  ).length;

  const deliveredPOs = purchaseOrders.filter(
    order => order.status === "Delivered"
  ).length;

  const totalOrderedQuantity = purchaseOrders.reduce(
    (total, order) => total + order.quantity,
    0
  );
  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>FactoryIQ</h2>

        <nav>
          {menuItems.map((item) => (
            <p
              key={item}
              className={activePage === item ? "active" : ""}
              onClick={() => setActivePage(item)}
            >
              {item}
            </p>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        <header>
          <h1>{activePage}</h1>
          <p>Manufacturing Excellence Portal</p>
        </header>
        {activePage === "Reports & Analytics" && (
          <section className="reports-page">
            <h2>Reports & Analytics</h2>

            <p>
              Analyze manufacturing performance using live database data.
            </p>
            <button
              className="report-export-btn"
              onClick={downloadManufacturingReport}
              disabled={
                projectsLoading ||
                productionLoading ||
                qualityLoading ||
                inventoryLoading ||
                purchaseOrdersLoading ||
                suppliersLoading ||
                Boolean(
                  projectsError ||
                  productionError ||
                  qualityError ||
                  inventoryError ||
                  purchaseOrdersError ||
                  suppliersError
                )
              }
            >
              Download CSV Report
            </button>
            <div className="reports-grid">
              <div className="report-card">
                <h3>Total Projects</h3>
                <p>{projects.length}</p>
              </div>

              <div className="report-card">
                <h3>Total Production Orders</h3>
                <p>{productionOrders.length}</p>
              </div>

              <div className="report-card">
                <h3>Total Units Inspected</h3>
                <p>
                  {qualityInspections.reduce(
                    (total, item) => total + item.inspectedQuantity,
                    0
                  )}
                </p>
              </div>

              <div className="report-card">
                <h3>Total Inventory Materials</h3>
                <p>{inventoryItems.length}</p>
              </div>

              <div className="report-card">
                <h3>Total Purchase Orders</h3>
                <p>{purchaseOrders.length}</p>
              </div>

              <div className="report-card">
                <h3>Total Suppliers</h3>
                <p>{suppliers.length}</p>
              </div>
            </div>
            <h3 className="reports-section-title">
              Manufacturing Performance
            </h3>

            <div className="reports-grid">
              <div className="report-card">
                <h3>Project Completion Rate</h3>
                <p>
                  {projects.length
                    ? Math.round(
                      (projects.filter(
                        (item) => item.status === "Completed"
                      ).length / projects.length) * 100
                    )
                    : 0}%
                </p>
              </div>

              <div className="report-card">
                <h3>Production Completion Rate</h3>
                <p>{productionCompletion}%</p>
              </div>

              <div className="report-card">
                <h3>Quality Pass Rate</h3>
                <p>
                  {qualityInspections.reduce(
                    (total, item) => total + item.inspectedQuantity,
                    0
                  )
                    ? Math.round(
                      (qualityInspections.reduce(
                        (total, item) => total + item.passedQuantity,
                        0
                      ) /
                        qualityInspections.reduce(
                          (total, item) => total + item.inspectedQuantity,
                          0
                        )) * 100
                    )
                    : 0}%
                </p>
              </div>

              <div className="report-card">
                <h3>Delivered Purchase Order Rate</h3>
                <p>
                  {purchaseOrders.length
                    ? Math.round(
                      (purchaseOrders.filter(
                        (item) => item.status === "Delivered"
                      ).length / purchaseOrders.length) * 100
                    )
                    : 0}%
                </p>
              </div>
            </div>
            <h2 className="reports-section-title">
              Manufacturing Performance Charts
            </h2>

            <div className="reports-charts-grid">
              <div className="report-chart-card">
                <h3>Project Status Distribution</h3>

                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={projectChartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                    />

                    <XAxis dataKey="name" stroke="#94a3b8" />

                    <YAxis
                      stroke="#94a3b8"
                      allowDecimals={false}
                    />

                    <Tooltip />

                    <Bar
                      dataKey="value"
                      name="Projects"
                      radius={[6, 6, 0, 0]}
                    >
                      {projectChartData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={chartColors[entry.name]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="report-chart-card">
                <h3>Production Status Distribution</h3>

                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={productionChartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                    />

                    <XAxis dataKey="name" stroke="#94a3b8" />

                    <YAxis
                      stroke="#94a3b8"
                      allowDecimals={false}
                    />

                    <Tooltip />

                    <Bar
                      dataKey="value"
                      name="Production Orders"
                      radius={[6, 6, 0, 0]}
                    >
                      {productionChartData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={chartColors[entry.name]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {/* QUALITY CHART */}

              <div className="report-chart-card">
                <h3>Quality Inspection Analysis</h3>

                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={qualityChartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                    />

                    <XAxis dataKey="name" stroke="#94a3b8" />

                    <YAxis
                      stroke="#94a3b8"
                      allowDecimals={false}
                    />

                    <Tooltip />

                    <Bar
                      dataKey="value"
                      name="Inspected Units"
                      radius={[6, 6, 0, 0]}
                    >
                      {qualityChartData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={chartColors[entry.name]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* PURCHASE ORDER CHART */}

              <div className="report-chart-card">
                <h3>Purchase Order Status Distribution</h3>

                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={purchaseOrderChartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                    />

                    <XAxis dataKey="name" stroke="#94a3b8" />

                    <YAxis
                      stroke="#94a3b8"
                      allowDecimals={false}
                    />

                    <Tooltip />

                    <Bar
                      dataKey="value"
                      name="Purchase Orders"
                      radius={[6, 6, 0, 0]}
                    >
                      {purchaseOrderChartData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={chartColors[entry.name]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        )}
        {activePage === "Overview" && (
          <section className="stats">
            <div className="card">
              <h3>Total Projects</h3>
              <p>{projects.length}</p>
            </div>

            <div className="card">
              <h3>Active Production</h3>
              <p>
                {
                  productionOrders.filter(
                    (order) => order.status === "In Progress"
                  ).length
                }
              </p>
            </div>

            <div className="card">
              <h3>Quality Checks</h3>
              <p>{qualityInspections.length}</p>
            </div>

            <div className="card">
              <h3>Pending Orders</h3>
              <p>
                {
                  purchaseOrders.filter(
                    (order) => order.status === "Pending"
                  ).length
                }
              </p>
            </div>
          </section>
        )}
        {activePage === "Projects" && (
          <section className="projects">
            <div className="project-header">
              <div>
                <h2>Project Management</h2>
                <p>Manage and track manufacturing projects.</p>
              </div>

              <button
                className="add-button"
                onClick={handleToggleForm}
              >
                + Add Project
              </button>
            </div>
            {projectsLoading && (
              <p>Loading projects from database...</p>
            )}

            {projectsError && (
              <p style={{ color: "red" }}>
                Error: {projectsError}. Please check whether the Django server is running.
              </p>
            )}
            {!projectsLoading && !projectsError && (
              <>
                <div className="project-stats">
                  <div className="project-stat-card">
                    <h3>Total Projects</h3>
                    <p>{totalProjects}</p>
                  </div>

                  <div className="project-stat-card">
                    <h3>Pending</h3>
                    <p>{pendingProjects}</p>
                  </div>

                  <div className="project-stat-card">
                    <h3>In Progress</h3>
                    <p>{inProgressProjects}</p>
                  </div>

                  <div className="project-stat-card">
                    <h3>Completed</h3>
                    <p>{completedProjects}</p>
                  </div>

                  <div className="stat-card">
                    <h3>Updated Projects</h3>
                    <p>{updatedProjectsCount}</p>
                  </div>
                </div>
                <div className="completion-card">
                  <div className="completion-header">
                    <h3>Project Completion</h3>
                    <span>{completionPercentage}%</span>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${completionPercentage}%` }}
                    ></div>
                  </div>

                  <p>
                    {completedProjects} of {totalProjects} projects completed
                  </p>
                </div>
                <div className="department-card">
                  <h3>Department-wise Projects</h3>

                  <div className="department-row">
                    <span>Production</span>
                    <strong>{productionCount}</strong>
                  </div>

                  <div className="department-track">
                    <div
                      className="department-fill"
                      style={{
                        width: `${(productionCount / maxDepartmentCount) * 100}%`
                      }}
                    ></div>
                  </div>

                  <div className="department-row">
                    <span>Quality</span>
                    <strong>{qualityCount}</strong>
                  </div>

                  <div className="department-track">
                    <div
                      className="department-fill"
                      style={{
                        width: `${(qualityCount / maxDepartmentCount) * 100}%`
                      }}
                    ></div>
                  </div>

                  <div className="department-row">
                    <span>Supply Chain</span>
                    <strong>{supplyChainCount}</strong>
                  </div>
                  <div className="department-track">
                    <div
                      className="department-fill"
                      style={{
                        width: `${(supplyChainCount / maxDepartmentCount) * 100}%`
                      }}
                    ></div>
                  </div>

                  <h3>Department Completion Progress</h3>

                  <p>
                    Production: {productionPercentage}%
                  </p>
                  <div className="completion-track">
                    <div
                      className="completion-fill"
                      style={{ width: `${productionPercentage}%` }}
                    ></div>
                  </div>

                  <p>
                    Quality: {qualityPercentage}%
                  </p>
                  <div className="completion-track">
                    <div
                      className="completion-fill"
                      style={{ width: `${qualityPercentage}%` }}
                    ></div>
                  </div>

                  <p>
                    Supply Chain: {supplyChainPercentage}%
                  </p>
                  <div className="completion-track">
                    <div
                      className="completion-fill"
                      style={{ width: `${supplyChainPercentage}%` }}
                    ></div>
                  </div>

                </div>
              </>
            )}

            {showForm && (
              <form
                className="project-form"
                onSubmit={handleAddProject}
              >
                <h3>
                  {editingId ? "Edit Project" : "Add New Project"}
                </h3>

                <div className="form-fields">
                  <input
                    type="text"
                    placeholder="Enter project name"
                    value={projectName}
                    onChange={(event) =>
                      setProjectName(event.target.value)
                    }
                    required
                  />

                  <select
                    value={department}
                    onChange={(event) =>
                      setDepartment(event.target.value)
                    }
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="Production">Production</option>
                    <option value="Quality">Quality</option>
                    <option value="Supply Chain">Supply Chain</option>
                  </select>

                  <select
                    value={status}
                    onChange={(event) =>
                      setStatus(event.target.value)
                    }
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                </div>

                <button type="submit" className="save-button">
                  {editingId ? "Update Project" : "Save Project"}
                </button>
                <button
                  type="button"
                  className="cancel-button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </form>
            )}
            <input
              type="text"
              className="search-input"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
            <select
              className="department-filter"
              value={departmentFilter}
              onChange={(event) =>
                setDepartmentFilter(event.target.value)
              }
            >
              <option value="All">All Departments</option>
              <option value="Production">Production</option>
              <option value="Quality">Quality</option>
              <option value="Supply Chain">Supply Chain</option>
            </select>
            <button
              type="button"
              className="reset-button"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>
            <select
              className="sort-select"
              value={sortOption}
              onChange={(event) =>
                setSortOption(event.target.value)
              }
            >
              <option value="id">Sort by Project ID</option>
              <option value="name-asc">Project Name (A–Z)</option>
              <option value="name-desc">Project Name (Z–A)</option>
            </select>
            <table className="project-table">
              <thead>
                <tr>
                  <th>Project ID</th>
                  <th>Project Name</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th>Last Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {sortedProjects.map((project) => (
                  <tr key={project.id}>
                    <td>{project.id}</td>
                    <td>{project.name}</td>
                    <td>{project.department}</td>
                    <td>
                      <span
                        className={`status ${project.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td>
                      {project.createdAt
                        ? new Date(project.createdAt).toLocaleString("en-IN", {
                          dateStyle: "short",
                          timeStyle: "short",
                        })
                        : "Not Available"}
                    </td>
                    <td>
                      {project.updatedAt ? (
                        <span className="updated-label">
                          {new Date(project.updatedAt).toLocaleString("en-IN", {
                            dateStyle: "short",
                            timeStyle: "short",
                          })}
                        </span>
                      ) : (
                        <span className="not-updated-label">
                          Not Updated
                        </span>
                      )}
                    </td>
                    <td>
                      <button
                        className="edit-button"
                        onClick={() => handleEditProject(project)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              {!projectsLoading && !projectsError && sortedProjects.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-message">
                    No projects found.
                  </td>
                </tr>
              )}
            </table>
          </section>
        )}
        {activePage === "Production" && (
          <section className="production-page">
            {productionLoading && (
              <p>Loading production orders from database...</p>
            )}

            {productionError && (
              <p style={{ color: "red" }}>
                Error: {productionError}. Please check whether the Django server is running.
              </p>
            )}
            <div className="stats-container">
              <div className="stat-card">
                <h3>Total Production Orders</h3>
                <p>{productionOrders.length}</p>
              </div>

              <div className="stat-card">
                <h3>In Progress</h3>
                <p>
                  {
                    productionOrders.filter(
                      (order) => order.status === "In Progress"
                    ).length
                  }
                </p>
              </div>

              <div className="stat-card">
                <h3>Completed</h3>
                <p>
                  {
                    productionOrders.filter(
                      (order) => order.status === "Completed"
                    ).length
                  }
                </p>
              </div>
              <div className="stat-card">
                <h3>Pending</h3>
                <p>
                  {
                    productionOrders.filter(
                      (order) => order.status === "Pending"
                    ).length
                  }
                </p>
              </div>
              <div className="stat-card">
                <h3>Total Production Quantity</h3>
                <p>{totalProductionQuantity}</p>
              </div>
              <div className="stat-card">
                <h3>Completed Production Quantity</h3>
                <p>{completedProductionQuantity}</p>
              </div>
              <div className="stat-card">
                <h3>Pending Production Quantity</h3>
                <p>{pendingProductionQuantity}</p>
              </div>
              <div className="stat-card">
                <h3>Quantity Validation</h3>
                <p
                  style={{
                    color: isQuantityBalanced ? "#16a34a" : "#dc2626",
                    fontWeight: "bold",
                  }}
                >
                  {isQuantityBalanced ? "Balanced" : "Not Balanced"}
                </p>
              </div>
              <div className="stat-card">
                <h3>Pending Order Percentage</h3>
                <p>{pendingOrderPercentage}%</p>
              </div>
              <div className="stat-card">
                <h3>Production Status Summary</h3>

                <p style={{ color: "#16a34a" }}>
                  Completed: {completedOrders}
                </p>

                <p style={{ color: "#d97706" }}>
                  Pending:{" "}
                  {productionOrders.filter(
                    (order) => order.status === "Pending"
                  ).length}
                </p>

                <p style={{ color: "#2563eb" }}>
                  In Progress:{" "}
                  {productionOrders.filter(
                    (order) => order.status === "In Progress"
                  ).length}
                </p>
              </div>
              <div className="stat-card">
                <h3>Average Quantity per Order</h3>
                <p>{averageProductionQuantity}</p>
              </div>
              <div className="stat-card">
                <h3>In Progress Production Quantity</h3>
                <p>{inProgressProductionQuantity}</p>
              </div>
            </div>
            <h3>Production Completion</h3>

            <p>{productionCompletion}%</p>
            <div className="production-progress-track">
              <div
                className="production-progress-fill"
                style={{ width: `${productionCompletion}%` }}
              ></div>
            </div>
            <p>
              {completedOrders} of {productionOrders.length} orders completed
            </p>

            <div className="stat-card">
              <h3>Quantity Completion</h3>
              <p>{quantityCompletion}%</p>

              <div className="production-progress-track">
                <div
                  className="production-progress-fill"
                  style={{ width: `${quantityCompletion}%` }}
                ></div>
              </div>
              <p>
                {completedProductionQuantity} of {totalProductionQuantity} units completed
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowProductionForm(true)}
            >
              + Add Production Order
            </button>

            {showProductionForm && (
              <div className="production-form">
                <h3>
                  {editingOrderId
                    ? "Edit Production Order"
                    : "Add Production Order"}
                </h3>

                <form
                  onSubmit={handleSaveProductionOrder}
                  noValidate
                >
                  <input
                    type="text"
                    placeholder="Enter Product Name"
                    value={productName}
                    onChange={(event) => setProductName(event.target.value)}
                  />

                  <input
                    type="number"
                    placeholder="Enter Quantity"
                    min="1"
                    step="1"
                    value={orderQuantity}
                    onChange={(event) =>
                      setOrderQuantity(event.target.value)
                    }
                  />

                  <select
                    value={orderStatus}
                    onChange={(event) => setOrderStatus(event.target.value)}
                  >
                    <option value="" disabled>
                      Select Status
                    </option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <button type="submit">
                    {editingOrderId ? "Update Order" : "Save Order"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setProductName("");
                      setOrderQuantity("");
                      setOrderStatus("");
                      setEditingOrderId(null);
                      setShowProductionForm(false);
                    }}
                  >
                    Cancel
                  </button>

                </form>
              </div>
            )}
            <h3>Production Orders</h3>
            <p className="production-order-count">
              Showing {sortedProductionOrders.length} of{" "}
              {productionOrders.length} orders
            </p>
            {productionSearch.trim() && (
              <p
                className={`production-search-result ${sortedProductionOrders.length > 0
                  ? "search-success"
                  : "search-empty"
                  }`}
              >
                {sortedProductionOrders.length} matching{" "}
                {sortedProductionOrders.length === 1 ? "order" : "orders"} found.
              </p>
            )}
            <input
              type="text"
              className="production-search"
              placeholder="Search by Order ID or Product Name..."
              value={productionSearch}
              onChange={(event) =>
                setProductionSearch(event.target.value)
              }
            />
            {productionSearch && (
              <button
                type="button"
                className="production-clear-search"
                onClick={() => setProductionSearch("")}
              >
                Clear
              </button>
            )}
            <select
              value={productionStatusFilter}
              onChange={(event) =>
                setProductionStatusFilter(event.target.value)
              }
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
            <button
              type="button"
              onClick={() => {
                setProductionSearch("");
                setProductionStatusFilter("All");
                setProductionSort("default");
              }}
            >
              Reset Filters
            </button>
            <select
              value={productionSort}
              onChange={(event) => setProductionSort(event.target.value)}
            >
              <option value="default">Sort by Order ID</option>
              <option value="name-asc">Product Name (A–Z)</option>
              <option value="name-desc">Product Name (Z–A)</option>
              <option value="quantity-high">Quantity (High–Low)</option>
              <option value="quantity-low">Quantity (Low–High)</option>
            </select>
            <div className="production-table-container">
              <table className="production-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Status</th>
                    <th>Created At</th>
                    <th>Last Updated</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {sortedProductionOrders.length === 0 ? (
                    <tr>
                      <td colSpan="7" style={{ textAlign: "center" }}>
                        No production orders found.
                      </td>
                    </tr>
                  ) : (
                    sortedProductionOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.productName}</td>
                        <td>{order.quantity}</td>
                        <td>
                          <span
                            className={`status-badge ${order.status
                              .toLowerCase()
                              .replace(/\s+/g, "-")}`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td>
                          {order.createdAt
                            ? new Date(order.createdAt).toLocaleString("en-IN", {
                              dateStyle: "short",
                              timeStyle: "short",
                            })
                            : "Not Available"}
                        </td>
                        <td
                          className={
                            order.updatedAt
                              ? "updated-time"
                              : "not-updated-time"
                          }
                        >
                          {order.updatedAt
                            ? new Date(order.updatedAt).toLocaleString("en-IN", {
                              dateStyle: "short",
                              timeStyle: "short",
                            })
                            : "Not Updated"}
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleEditProductionOrder(order)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteProductionOrder(order.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {activePage === "Quality" && (
          <section className="quality-page">

            <h2>Quality Management</h2>
            {qualityLoading && (
              <p>Loading quality inspections from database...</p>
            )}

            {qualityError && (
              <p style={{ color: "red" }}>
                Error: {qualityError}. Please check whether the Django server is running.
              </p>
            )}
            <div className="stats-container">
              <div className="stat-card">
                <h3>Total Inspections</h3>
                <p>{qualityInspections.length}</p>
              </div>

              <div className="stat-card">
                <h3>Passed Inspections</h3>
                <p>{passedInspections}</p>
              </div>

              <div className="stat-card">
                <h3>Failed Inspections</h3>
                <p>{failedInspections}</p>
              </div>

              <div className="stat-card">
                <h3>Total Units Inspected</h3>
                <p>{totalInspected}</p>
              </div>

              <div className="stat-card">
                <h3>Passed Units</h3>
                <p>{totalPassed}</p>
              </div>

              <div className="stat-card">
                <h3>Rejected Units</h3>
                <p>{totalRejected}</p>
              </div>

              <div className="stat-card">
                <h3>Quality Pass Rate</h3>
                <p>{qualityPassRate}%</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                resetQualityForm();
                setShowQualityForm(true);
              }}
            >
              + Add Quality Inspection
            </button>

            {showQualityForm && (
              <div className="quality-form">
                <h3>
                  {editingQualityId
                    ? "Edit Quality Inspection"
                    : "Add Quality Inspection"}
                </h3>

                <form onSubmit={handleSaveQuality} noValidate>

                  <input
                    type="text"
                    placeholder="Enter Product Name"
                    value={qualityProduct}
                    onChange={(e) =>
                      setQualityProduct(e.target.value)
                    }
                  />

                  <input
                    type="number"
                    placeholder="Inspected Quantity"
                    min="1"
                    step="1"
                    value={inspectedQty}
                    onChange={(e) =>
                      setInspectedQty(e.target.value)
                    }
                  />

                  <input
                    type="number"
                    placeholder="Passed Quantity"
                    min="0"
                    step="1"
                    value={passedQty}
                    onChange={(e) =>
                      setPassedQty(e.target.value)
                    }
                  />

                  <p>
                    Rejected Quantity:{" "}
                    {inspectedQty !== "" && passedQty !== ""
                      ? Number(inspectedQty) - Number(passedQty)
                      : 0}
                  </p>

                  <button type="submit">
                    {editingQualityId
                      ? "Update Inspection"
                      : "Save Inspection"}
                  </button>

                  <button
                    type="button"
                    onClick={resetQualityForm}
                  >
                    Cancel
                  </button>

                </form>
              </div>
            )}

            <h3>Quality Inspections</h3>

            <p>
              Showing {filteredQuality.length} of{" "}
              {qualityInspections.length} inspections
            </p>

            <div className="quality-filters">

              <input
                type="text"
                placeholder="Search by ID or Product Name..."
                value={qualitySearch}
                onChange={(e) =>
                  setQualitySearch(e.target.value)
                }
              />

              <select
                value={qualityFilter}
                onChange={(e) =>
                  setQualityFilter(e.target.value)
                }
              >
                <option value="All">All Statuses</option>
                <option value="Passed">Passed</option>
                <option value="Failed">Failed</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  setQualitySearch("");
                  setQualityFilter("All");
                  setQualitySort("default");
                }}
              >
                Reset Filters
              </button>

              <select
                value={qualitySort}
                onChange={(e) =>
                  setQualitySort(e.target.value)
                }
              >
                <option value="default">Sort by Inspection ID</option>
                <option value="name-asc">Product Name (A–Z)</option>
                <option value="name-desc">Product Name (Z–A)</option>
                <option value="quantity-high">
                  Quantity (High–Low)
                </option>
                <option value="quantity-low">
                  Quantity (Low–High)
                </option>
              </select>

            </div>

            <div className="quality-table-container">
              <table className="quality-table">
                <thead>
                  <tr>
                    <th>Inspection ID</th>
                    <th>Product Name</th>
                    <th>Inspected</th>
                    <th>Passed</th>
                    <th>Rejected</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredQuality.length === 0 ? (
                    <tr>
                      <td colSpan="7">
                        No quality inspections found.
                      </td>
                    </tr>
                  ) : (
                    filteredQuality.map((item) => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.productName}</td>
                        <td>{item.inspectedQuantity}</td>
                        <td>{item.passedQuantity}</td>
                        <td>{item.rejectedQuantity}</td>

                        <td>
                          <span
                            className={
                              item.status === "Passed"
                                ? "quality-passed"
                                : "quality-failed"
                            }
                          >
                            {item.status}
                          </span>
                        </td>

                        <td>
                          <button
                            type="button"
                            onClick={() =>
                              handleEditQuality(item)
                            }
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteQuality(item.id)
                            }
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </section>
        )}
        {activePage === "Inventory" && (
          <section className="inventory-page">
            <h2>Inventory Management</h2>

            <p className="inventory-description">
              Monitor materials, stock availability and reorder requirements.
            </p>
            {inventoryLoading && (
              <p>Loading inventory from database...</p>
            )}

            {inventoryError && (
              <p style={{ color: "red" }}>
                Error: {inventoryError}. Please check whether the Django server is running.
              </p>
            )}
            <div className="inventory-stats">
              <div className="stat-card">
                <h3>Total Materials</h3>
                <p>{inventoryItems.length}</p>
              </div>

              <div className="stat-card">
                <h3>In Stock</h3>
                <p>{inStockCount}</p>
              </div>

              <div className="stat-card">
                <h3>Low Stock</h3>
                <p>{lowStockCount}</p>
              </div>

              <div className="stat-card">
                <h3>Out of Stock</h3>
                <p>{outOfStockCount}</p>
              </div>

              <div className="stat-card">
                <h3>Reorder Required</h3>
                <p>{reorderRequired}</p>
              </div>
            </div>

            <button
              type="button"
              className="inventory-add-button"
              onClick={() => {
                resetInventoryForm();
                setShowInventoryForm(true);
              }}
            >
              + Add Material
            </button>

            {showInventoryForm && (
              <div className="inventory-form">
                <h3>
                  {editingInventoryId ? "Edit Material" : "Add New Material"}
                </h3>

                <form onSubmit={handleSaveInventory} noValidate>
                  <input
                    type="text"
                    placeholder="Material Name"
                    value={inventoryName}
                    onChange={e => setInventoryName(e.target.value)}
                  />

                  <input
                    type="number"
                    placeholder="Stock Quantity"
                    min="0"
                    step="1"
                    value={inventoryQuantity}
                    onChange={e => setInventoryQuantity(e.target.value)}
                  />

                  <input
                    type="text"
                    placeholder="Unit (Kg, Pieces, Rolls)"
                    value={inventoryUnit}
                    onChange={e => setInventoryUnit(e.target.value)}
                  />

                  <input
                    type="number"
                    placeholder="Reorder Level"
                    min="0"
                    step="1"
                    value={inventoryReorder}
                    onChange={e => setInventoryReorder(e.target.value)}
                  />

                  <button type="submit" className="inventory-save">
                    {editingInventoryId ? "Update Material" : "Save Material"}
                  </button>

                  <button
                    type="button"
                    className="inventory-cancel"
                    onClick={resetInventoryForm}
                  >
                    Cancel
                  </button>
                </form>
              </div>
            )}

            <div className="inventory-heading">
              <h3>Material Inventory</h3>

              <p>
                Showing {filteredInventory.length} of {inventoryItems.length} materials
              </p>
            </div>

            <div className="inventory-filters">
              <input
                type="text"
                placeholder="Search by ID or Material Name..."
                value={inventorySearch}
                onChange={e => setInventorySearch(e.target.value)}
              />

              <select
                value={inventoryFilter}
                onChange={e => setInventoryFilter(e.target.value)}
              >
                <option value="All">All Stock Statuses</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>

              <button type="button" onClick={resetInventoryFilters}>
                Reset Filters
              </button>

              <select
                value={inventorySort}
                onChange={e => setInventorySort(e.target.value)}
              >
                <option value="default">Sort by Material ID</option>
                <option value="name-asc">Material Name (A–Z)</option>
                <option value="name-desc">Material Name (Z–A)</option>
                <option value="quantity-high">Quantity (High–Low)</option>
                <option value="quantity-low">Quantity (Low–High)</option>
              </select>
            </div>

            <div className="inventory-table-container">
              <table className="inventory-table">
                <thead>
                  <tr>
                    <th>Material ID</th>
                    <th>Material Name</th>
                    <th>Quantity</th>
                    <th>Unit</th>
                    <th>Reorder Level</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredInventory.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="inventory-empty">
                        No materials found.
                      </td>
                    </tr>
                  ) : (
                    filteredInventory.map(item => {
                      const stockStatus = getInventoryStatus(item);

                      const statusClass =
                        stockStatus === "In Stock"
                          ? "stock-in"
                          : stockStatus === "Low Stock"
                            ? "stock-low"
                            : "stock-out";

                      return (
                        <tr key={item.id}>
                          <td>{item.id}</td>
                          <td>{item.name}</td>
                          <td>{item.quantity}</td>
                          <td>{item.unit}</td>
                          <td>{item.reorderLevel}</td>

                          <td>
                            <span className={`inventory-badge ${statusClass}`}>
                              {stockStatus}
                            </span>
                          </td>

                          <td>
                            <button
                              type="button"
                              className="inventory-edit"
                              onClick={() => handleEditInventory(item)}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              className="inventory-delete"
                              onClick={() => handleDeleteInventory(item.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {activePage === "Supply Chain" && (
          <section className="supply-page">
            <h2>Supply Chain Management</h2>

            <p className="supply-description">
              Manage suppliers, purchase orders and material deliveries.
            </p>

            {/* SUPPLIER DIRECTORY */}

            <h3>Supplier Directory</h3>
            {suppliersLoading && (
              <p>Loading suppliers from database...</p>
            )}

            {suppliersError && (
              <p style={{ color: "red" }}>
                Suppliers Error: {suppliersError}. Please check whether the Django server is running.
              </p>
            )}
            <div className="supplier-grid">
              {suppliers.map(supplier => (
                <div className="supplier-card" key={supplier.id}>
                  <h4>{supplier.name}</h4>
                  <p>Supplier ID: {supplier.id}</p>
                  <p>Contact: {supplier.contact}</p>
                  <p>Location: {supplier.location}</p>
                </div>
              ))}
            </div>

            {/* PURCHASE ORDER STATISTICS */}

            <h3 className="supply-section-title">Purchase Order Overview</h3>
            {purchaseOrdersLoading && (
              <p>Loading purchase orders from database...</p>
            )}

            {purchaseOrdersError && (
              <p style={{ color: "red" }}>
                Purchase Orders Error: {purchaseOrdersError}. Please check whether the Django server is running.
              </p>
            )}
            <div className="supply-stats">
              <div className="stat-card">
                <h3>Total Purchase Orders</h3>
                <p>{purchaseOrders.length}</p>
              </div>

              <div className="stat-card">
                <h3>Pending Orders</h3>
                <p>{pendingPOs}</p>
              </div>

              <div className="stat-card">
                <h3>Ordered</h3>
                <p>{orderedPOs}</p>
              </div>

              <div className="stat-card">
                <h3>Delivered</h3>
                <p>{deliveredPOs}</p>
              </div>

              <div className="stat-card">
                <h3>Total Ordered Quantity</h3>
                <p>{totalOrderedQuantity}</p>
              </div>
            </div>

            {/* ADD PURCHASE ORDER */}

            <button
              type="button"
              className="supply-add-button"
              onClick={() => {
                resetPOForm();
                setShowPOForm(true);
              }}
            >
              + Create Purchase Order
            </button>

            {showPOForm && (
              <div className="supply-form">
                <h3>
                  {editingPOId ? "Edit Purchase Order" : "Create Purchase Order"}
                </h3>

                <form onSubmit={handleSavePO} noValidate>
                  <label>Supplier</label>

                  <select
                    value={poSupplier}
                    onChange={e => setPoSupplier(e.target.value)}
                  >
                    <option value="">Select Supplier</option>
                    {suppliers.map(supplier => (
                      <option key={supplier.id} value={supplier.name}>
                        {supplier.name}
                      </option>
                    ))}
                  </select>

                  <label>Material Name</label>

                  <input
                    type="text"
                    placeholder="Enter Material Name"
                    value={poMaterial}
                    onChange={e => setPoMaterial(e.target.value)}
                  />

                  <label>Quantity</label>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="Enter Quantity"
                    value={poQuantity}
                    onChange={e => setPoQuantity(e.target.value)}
                  />

                  <label>Order Date</label>

                  <input
                    type="date"
                    value={poOrderDate}
                    onChange={e => setPoOrderDate(e.target.value)}
                  />

                  <label>Expected Delivery Date</label>

                  <input
                    type="date"
                    value={poExpectedDate}
                    onChange={e => setPoExpectedDate(e.target.value)}
                  />

                  <label>Order Status</label>

                  <select
                    value={poStatus}
                    onChange={e => setPoStatus(e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Ordered">Ordered</option>
                    <option value="Delivered">Delivered</option>
                  </select>

                  <button type="submit" className="supply-save">
                    {editingPOId ? "Update Purchase Order" : "Save Purchase Order"}
                  </button>

                  <button
                    type="button"
                    className="supply-cancel"
                    onClick={resetPOForm}
                  >
                    Cancel
                  </button>
                </form>
              </div>
            )}

            {/* PURCHASE ORDER TABLE */}

            <div className="supply-table-heading">
              <h3>Purchase Orders</h3>

              <p>
                Showing {filteredPOs.length} of {purchaseOrders.length} orders
              </p>
            </div>

            <div className="supply-filters">
              <input
                type="text"
                placeholder="Search by ID, Supplier or Material..."
                value={poSearch}
                onChange={e => setPoSearch(e.target.value)}
              />

              <select
                value={poFilter}
                onChange={e => setPoFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Ordered">Ordered</option>
                <option value="Delivered">Delivered</option>
              </select>

              <button type="button" onClick={resetPOFilters}>
                Reset Filters
              </button>

              <select
                value={poSort}
                onChange={e => setPoSort(e.target.value)}
              >
                <option value="default">Sort by Order ID</option>
                <option value="quantity-high">Quantity (High–Low)</option>
                <option value="quantity-low">Quantity (Low–High)</option>
                <option value="date-new">Order Date (Newest)</option>
                <option value="date-old">Order Date (Oldest)</option>
              </select>
            </div>

            <div className="supply-table-container">
              <table className="supply-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Supplier</th>
                    <th>Material</th>
                    <th>Quantity</th>
                    <th>Order Date</th>
                    <th>Expected Delivery</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {purchaseOrdersLoading ? (
                    <tr>
                      <td colSpan="8" className="supply-empty">
                        Loading purchase orders...
                      </td>
                    </tr>
                  ) : purchaseOrdersError ? (
                    <tr>
                      <td colSpan="8" className="supply-empty">
                        Unable to load purchase orders.
                      </td>
                    </tr>
                  ) : filteredPOs.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="supply-empty">
                        No purchase orders found.
                      </td>
                    </tr>
                  ) : (
                    filteredPOs.map(order => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.supplier}</td>
                        <td>{order.material}</td>
                        <td>{order.quantity}</td>
                        <td>{order.orderDate}</td>
                        <td>{order.expectedDate}</td>

                        <td>
                          <select
                            className={`po-status po-${order.status.toLowerCase()}`}
                            value={order.status}
                            onChange={async (e) => {
                              const newStatus = e.target.value;

                              try {
                                const response = await fetch(
                                  `${API_URL}/purchase-orders/${order.apiId}/`,
                                  {
                                    method: "PATCH",
                                    headers: {
                                      "Content-Type": "application/json",
                                    },
                                    body: JSON.stringify({
                                      status: newStatus,
                                    }),
                                  }
                                );

                                if (!response.ok) {
                                  throw new Error("Failed to update purchase order status.");
                                }

                                setPurchaseOrders(previousOrders =>
                                  previousOrders.map(item =>
                                    item.apiId === order.apiId
                                      ? { ...item, status: newStatus }
                                      : item
                                  )
                                );
                              } catch (error) {
                                alert("Failed to update status: " + error.message);
                              }
                            }}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Ordered">Ordered</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>

                        <td>
                          <button
                            type="button"
                            className="supply-edit"
                            onClick={() => handleEditPO(order)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="supply-delete"
                            onClick={() => handleDeletePO(order.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>


    </div >

  );

}

export default App;
