
from rest_framework import viewsets
from .models import (
    Project,
    ProductionOrder,
    QualityInspection,
    InventoryItem,
    Supplier,
    PurchaseOrder,
)
from .serializers import (
    ProjectSerializer,
    ProductionOrderSerializer,
    QualityInspectionSerializer,
    InventoryItemSerializer,
    SupplierSerializer,
    PurchaseOrderSerializer,
)


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all().order_by("-id")
    serializer_class = ProjectSerializer


class ProductionOrderViewSet(viewsets.ModelViewSet):
    queryset = ProductionOrder.objects.all().order_by("-id")
    serializer_class = ProductionOrderSerializer


class QualityInspectionViewSet(viewsets.ModelViewSet):
    queryset = QualityInspection.objects.all().order_by("-id")
    serializer_class = QualityInspectionSerializer


class InventoryItemViewSet(viewsets.ModelViewSet):
    queryset = InventoryItem.objects.all().order_by("-id")
    serializer_class = InventoryItemSerializer


class SupplierViewSet(viewsets.ModelViewSet):
    queryset = Supplier.objects.all().order_by("-id")
    serializer_class = SupplierSerializer


class PurchaseOrderViewSet(viewsets.ModelViewSet):
    queryset = PurchaseOrder.objects.all().order_by("-id")
    serializer_class = PurchaseOrderSerializer
