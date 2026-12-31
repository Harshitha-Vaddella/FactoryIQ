
from django.db import models
from django.utils import timezone


class Project(models.Model):
    project_id = models.CharField(max_length=20, unique=True)
    project_name = models.CharField(max_length=200)
    department = models.CharField(max_length=100)
    status = models.CharField(max_length=30, default="Pending")
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.project_id


class ProductionOrder(models.Model):
    order_id = models.CharField(max_length=20, unique=True)
    product_name = models.CharField(max_length=200)
    quantity = models.PositiveIntegerField()
    status = models.CharField(max_length=30, default="Pending")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.order_id


class QualityInspection(models.Model):
    inspection_id = models.CharField(max_length=20, unique=True)
    product_name = models.CharField(max_length=200)
    inspected_quantity = models.PositiveIntegerField()
    passed_quantity = models.PositiveIntegerField()
    rejected_quantity = models.PositiveIntegerField()
    status = models.CharField(max_length=30)
    inspected_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.inspection_id


class InventoryItem(models.Model):
    item_id = models.CharField(max_length=20, unique=True)
    item_name = models.CharField(max_length=200)
    quantity = models.PositiveIntegerField()
    unit = models.CharField(max_length=50)
    reorder_level = models.PositiveIntegerField()
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.item_id


class Supplier(models.Model):
    supplier_id = models.CharField(max_length=20, unique=True)
    supplier_name = models.CharField(max_length=200)
    phone = models.CharField(max_length=20)
    location = models.CharField(max_length=150)

    def __str__(self):
        return self.supplier_name


class PurchaseOrder(models.Model):
    order_id = models.CharField(max_length=20, unique=True)
    supplier = models.ForeignKey(
        Supplier,
        on_delete=models.PROTECT,
        related_name="purchase_orders"
    )
    material_name = models.CharField(max_length=200)
    quantity = models.PositiveIntegerField()
    order_date = models.DateField()
    expected_delivery_date = models.DateField()
    status = models.CharField(max_length=30, default="Pending")

    def __str__(self):
        return self.order_id
