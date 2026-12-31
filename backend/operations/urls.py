
from rest_framework.routers import DefaultRouter
from .views import (
    ProjectViewSet,
    ProductionOrderViewSet,
    QualityInspectionViewSet,
    InventoryItemViewSet,
    SupplierViewSet,
    PurchaseOrderViewSet,
)

router = DefaultRouter()

router.register("projects", ProjectViewSet)
router.register("production-orders", ProductionOrderViewSet)
router.register("quality-inspections", QualityInspectionViewSet)
router.register("inventory-items", InventoryItemViewSet)
router.register("suppliers", SupplierViewSet)
router.register("purchase-orders", PurchaseOrderViewSet)

urlpatterns = router.urls
