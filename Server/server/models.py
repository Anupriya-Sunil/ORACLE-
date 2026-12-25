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
    product_photo=models.FileField(upload_to="Assets/product/")
    product_price=models.CharField(max_length=50)
    product_status=models.CharField(max_length=50)
    brand=models.ForeignKey(tbl_brand,on_delete=models.CASCADE)
    category=models.ForeignKey(tbl_category,on_delete=models.CASCADE)


class tbl_shop(models.Model):
    shop_name=models.CharField(max_length=50)
    shop_email=models.EmailField(unique=True)
    shop_password=models.CharField(max_length=50)
    shop_location=models.CharField(max_length=50)
    shop_photo=models.FileField(upload_to="Assets/shop/")
    shop_license=models.FileField(upload_to="Assets/license/")
    place=models.ForeignKey(tbl_place,on_delete=models.CASCADE)


class tbl_shopproduct(models.Model):
    shop=models.ForeignKey(tbl_shop,on_delete=models.CASCADE)
    product=models.ForeignKey(tbl_product,on_delete=models.CASCADE)



class tbl_stock(models.Model):
    shopproduct=models.ForeignKey(tbl_shopproduct,on_delete=models.CASCADE)
    stock_date=models.DateField()
    stock_qty=models.CharField(max_length=50)




class tbl_customer(models.Model):
    customer_name=models.CharField(max_length=50)
    customer_contact=models.CharField(max_length=50)
   

   
class tbl_complaint(models.Model):
    complaint_title=models.CharField(max_length=100)
    complaint_content=models.CharField(max_length=500)
    complaint_status=models.CharField(max_length=50)
    complaint_reply=models.CharField(max_length=500)
    shop=models.ForeignKey(tbl_shop,on_delete=models.CASCADE)
 
class tbl_booking(models.Model):
    booking_amount=models.CharField(max_length=50)
    booking_date=models.DateField(auto_now_add=True)
    booking_status=models.IntegerField(default=0)
    customer=models.ForeignKey(tbl_customer,on_delete=models.CASCADE)
    
class tbl_bookingitem(models.Model):
    bookingitem_qty=models.IntegerField(default=1)
    booking=models.ForeignKey(tbl_booking,on_delete=models.CASCADE)
    shopproduct=models.ForeignKey(tbl_shopproduct,on_delete=models.CASCADE)
    bookingitem_price=models.CharField(max_length=50)

