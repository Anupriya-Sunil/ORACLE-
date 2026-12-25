from django.db import models
class tbl_district(models.Model):
    district_name = models.CharField(max_length=50)
class tbl_place(models.Model):
    place_name = models.CharField(max_length=50)
    district=models.ForeignKey(tbl_district,on_delete=models.CASCADE)


class tbl_category(models.Model):
     category_name=models.CharField(max_length=50)
class tbl_subcategory(models.Model):
    subcategory_name = models.CharField(max_length=50)
    category=models.ForeignKey(tbl_category,on_delete=models.CASCADE)
class tbl_user(models.Model):
    user_name = models.CharField(max_length=50)
    user_email = models.EmailField(unique=True)
    user_contact = models.CharField(max_length=50)
    user_address = models.CharField(max_length=50)
    user_password = models.CharField(max_length=50)
    user_photo = models.FileField(upload_to="Assets/user/")
    place=models.ForeignKey(tbl_place,on_delete=models.CASCADE)
class tbl_admin(models.Model):
    admin_name =models.CharField(max_length=50)
    admin_email =models.EmailField(unique=True)
    admin_password=models.CharField(max_length=50)
class tbl_brand(models.Model):
    brand_name=models.CharField(max_length=50)
class tbl_product(models.Model):
    product_name=models.CharField(max_length=50)
    product_details=models.CharField(max_length=50)
    product_photo=models.FileField(upload_to="Assets/user/")
    product_price=models.CharField(max_length=50)
    product_status=models.CharField(max_length=50)
    brand=models.ForeignKey(tbl_brand,on_delete=models.CASCADE)
    category=models.ForeignKey(tbl_category,on_delete=models.CASCADE)


# class tbl_shop(models.Model):
#     shop_name=models.CharField(max_length=50)
# class tbl_shopproduct(models.Model):
#     shopproduct_name=models.CharField(max_length=50)
# class tbl_stock(models.Model):
#     stock_name=models.CharField(max_length=50)
# class tbl_booking(models.Model):
#     booking_name=models.CharField(max_length=50)
# class tbl_place(models.Model):
#    place_name=models.CharField(max_length=50)
# class tbl_customer(models.Model):
#    customer_name=models.CharField(max_length=50)
# class tbl_complaint(models.Model):
#     complaint_name=models.CharField(max_length=50)
 
