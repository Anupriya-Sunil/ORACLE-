from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from server.models import *
import json


@csrf_exempt
def District(request):
    districtdata=list(tbl_district.objects.values())
    if request.method == 'POST':
        data=json.loads(request.body)
        tbl_district.objects.create(district_name=data["district_name"])
        return JsonResponse({'msg':"Data inserted",'districtdata':districtdata})
    else:
        return JsonResponse({'districtdata':districtdata})

@csrf_exempt
def Deletedistrict(request,did):
    if request.method == 'DELETE': 
       tbl_district.objects.get(id=did).delete()
    return JsonResponse({'msg':"Data deleted...."})


@csrf_exempt
def Editdistrict(request,eid):
    districtdata=list(tbl_district.objects.values())
    if request.method == 'PUT':
        districtOne=tbl_district.objects.get(id=eid)
        data=json.loads(request.body)
        districtOne.district_name=data["district_name"]
        districtOne.save()
        districtdata=list(tbl_district.objects.values())
        return JsonResponse({'msg':"Data inserted",'districtdata':districtdata})
    else:
        return JsonResponse({'districtdata':districtdata})

@csrf_exempt
def place(request):
    districtdata=list(tbl_district.objects.values())
    placedata=list(tbl_place.objects.values("id",'place_name','district__district_name'))
    if request.method=="POST":
        data=json.loads(request.body)
        tbl_place.objects.create(place_name=data['place_name'],district=tbl_district.objects.get(id=data['district_id']))
        return JsonResponse({'msg':"Data inserted..",'districtdata':districtdata,'placedata':placedata})
    else:
         return JsonResponse({'districtdata':districtdata,'placedata':placedata})
        
@csrf_exempt
def Editplace(request,eid):
    placeOne=tbl_place.objects.get(id=eid)
    placedata=list(tbl_place.objects.values())
    districtdata=list(tbl_district.objects.values())
    if request.method == 'PUT':
        placeOne=tbl_place.objects.get(id=data['district_id'])
        data=json.loads(request.body)
        placeOne.place_name=data["place_name"]
        placeOne.save()
        placedata=list(tbl_place.objects.values())
        return JsonResponse({'msg':"Data inserted",'placedata':placedata})
    else:
        return JsonResponse({'placedata':placedata,'districtdata':districtdata})

@csrf_exempt
def Deleteplace(request,did):
    if request.method == 'DELETE': 
       tbl_place.objects.get(id=did).delete()
    return JsonResponse({'msg':"Data deleted...."})


@csrf_exempt
def Category(request):
    categorydata=list(tbl_category.objects.values())
    if request.method == 'POST':
        data=json.loads(request.body)
        tbl_category.objects.create(category_name=data["category_name"])
        return JsonResponse({'msg':"Data inserted",'categorydata':categorydata})
    else:
        return JsonResponse({'categorydata':categorydata})

@csrf_exempt
def Deletecategory(request,cid):
    if request.method == 'DELETE': 
       tbl_category.objects.get(id=cid).delete()
    return JsonResponse({'msg':"Data deleted...."})

@csrf_exempt
def Editcategory(request,eid):
    categorydata=list(tbl_category.objects.values())
    if request.method == 'PUT':
        categoryOne=tbl_category.objects.get(id=eid)
        data=json.loads(request.body)
        categoryOne.category_name=data["category_name"]
        categoryOne.save()
        categorydata=list(tbl_category.objects.values())
        return JsonResponse({'msg':"Data inserted",'categorydata':categorydata})
    else:
        return JsonResponse({'categorydata':categorydata})

@csrf_exempt
def subcategory(request):
    categorytdata=list(tbl_category.objects.values())
    subcategorydata=list(tbl_subcategory.objects.values("id",'subcategory_name','category__category_name'))
    if request.method=="POST":
        data=json.loads(request.body)
        tbl_subcategory.objects.create(subcategory_name=data['subcategory_name'],category=tbl_category.objects.get(id=data['category_id']))
        return JsonResponse({'msg':"Data inserted..",'categorytdata':categorytdata,'subcategorydata':subcategorydata})
    else:
         return JsonResponse({'categorytdata':categorytdata,'subcategorydata':subcategorydata})

@csrf_exempt
def Editsubcategory(request,eid):
    subcategoryOne=tbl_subcategory.objects.get(id=eid)
    subcategorydata=list(tbl_subcategory.objects.values())
    categorytdata=list(tbl_category.objects.values())
    if request.method == 'PUT':
        subcategoryOne=tbl_subcategory.objects.get(id=eid)
        data=json.loads(request.body)
        subcategoryOne.subcategory_name=data["subcategory_name"]
        subcategoryOne.save()
        subcategorydata=list(tbl_subcategory.objects.values())
        return JsonResponse({'msg':"Data inserted",'subcategorydata':subcategorydata,'categorydata':categorytdata})
    else:
        return JsonResponse({'subcategorydata':subcategorydata,'categorydata':categorytdata})

@csrf_exempt
def Deletesubcategory(request,cid):
    if request.method == 'DELETE': 
       tbl_subcategory.objects.get(id=cid).delete()
    return JsonResponse({'msg':"Data deleted...."})

@csrf_exempt
def user(request):
    if request.method=="POST":
        name=request.POST['name']
        email=request.POST['email']
        contact=request.POST['contact']
        password=request.POST['password']
        Address=request.POST['Address']
        photo=request.FILES['photo']
        place_id =tbl_place.objects.get(id=request.POST['place_id'])
        tbl_user.objects.create(user_name=name,user_email=email,user_contact=contact,user_password=password,user_address=Address,user_photo=photo,place=place_id)
    return JsonResponse({'msg':"successfull"})
@csrf_exempt
def Admin(request):
    admindata=list(tbl_admin.objects.values())
    if request.method=="POST":
        name=request.POST['name']
        email=request.POST['email']
        password=request.POST['password']
        tbl_admin.objects.create(admin_name=name,admin_email=email,admin_password=password)
    return JsonResponse({'msg':"successfully added"})
@csrf_exempt
def Deleteadmin(request,did):
    if request.method == 'DELETE': 
       tbl_admin.objects.get(id=did).delete()
    return JsonResponse({'msg':"Data deleted...."})
@csrf_exempt
def Editadmin(request,eid):
    admindata=list(tbl_admin.objects.values())
    if request.method == 'PUT':
        adminOne=tbl_admin.objects.get(id=eid)
        data=json.loads(request.body)
        adminOne.admin_name=data["admin_name"]
        adminOne.save()
        admindata=list(tbl_admin.objects.values())
        return JsonResponse({'msg':"Data inserted",'admindata':admindata})
    else:
        return JsonResponse({'admindata':admindata})

@csrf_exempt
def Login(request):
 if request.method=="GET":
    data=json.loads(request.body)
    email=data['email']
    password=data['password']
    userdata=tbl_user.objects.filter(user_email=email,user_password=password).first()
    admindata=tbl_admin.objects.filter(admin_email=email,admin_password=password).first()
    if userdata:
        return JsonResponse({'user_id':userdata.id,"user_name":userdata.user_name})
    elif admindata:
        return JsonResponse({'admin_id':admindata.id,"admin_name":admindata.admin_name})
    else:
        return JsonResponse({"msg":"invalid email or password"})
    


@csrf_exempt
def brand(request):
    if request.method == 'POST':
        data=json.loads(request.body)
        tbl_brand.objects.create(brand_name=data["brand_name"])
    return JsonResponse({'msg':"Data inserted"})
@csrf_exempt
def Deletebrand(request,bid):
    if request.method == 'DELETE': 
       tbl_brand.objects.get(id=bid).delete()
    return JsonResponse({'msg':"Data deleted...."})
@csrf_exempt
def Editbrand(request,eid):
    branddata=list(tbl_brand.objects.values())
    if request.method == 'PUT':
        brandOne=tbl_brand.objects.get(id=eid)
        data=json.loads(request.body)
        brandOne.brand_name=data["brand_name"]
        brandOne.save()
        branddata=list(tbl_brand.objects.values())
        return JsonResponse({'msg':"Data inserted",'branddata':branddata})
    else:
        return JsonResponse({'branddata':branddata})


@csrf_exempt
def product(request):
    if request.method == 'POST':
        name=request.POST['name']
        details=request.POST['details']
        photo=request.FILES['photo']
        price=request.POST['price']
        status=request.POST['status']
        category_id =tbl_category.objects.get(id=request.POST['category_id'])
        brand_id =tbl_brand.objects.get(id=request.POST['brand_id'])
        tbl_product.objects.create(product_name=name,product_details=details,product_photo=photo,product_price=price,product_status=status,category=category_id,brand=brand_id)
        return JsonResponse({'msg':"successfully added"})
        tbl_product.objects.create(product_name=request.POST["product_name"])
    return JsonResponse({'msg':"Data inserted"})
@csrf_exempt
def Deleteproduct(request,pid):
    if request.method == 'DELETE': 
       tbl_product.objects.get(id=pid).delete()
    return JsonResponse({'msg':"Data deleted...."})
@csrf_exempt
def Editproduct(request,eid):
    productdata=list(tbl_product.objects.values())
    if request.method == 'PUT':
        productOne=tbl_product.objects.get(id=eid)
        data=json.loads(request.body)
        productOne.product_name=data["product_name"]
        productOne.save()
        productdata=list(tbl_product.objects.values())
        return JsonResponse({'msg':"Data inserted",'productdata':productdata})
    else:
        return JsonResponse({'productdata':productdata})

@csrf_exempt
def shop(request):
    if request.method == 'POST':
        tbl_shop.objects.create(shop_name=request.POST["shop_name"])
    return JsonResponse({'msg':"Data inserted"})
@csrf_exempt
def shopproduct(request):
    if request.method == 'POST':
        tbl_shopproduct.objects.create(shopproduct_name=request.POST["shopproduct_name"])
    return JsonResponse({'msg':"Data inserted"})
@csrf_exempt
def stock(request):
    if request.method == 'POST':
        tbl_stock.objects.create(stock_name=request.POST["stock_name"])
    return JsonResponse({'msg':"Data inserted"})
@csrf_exempt
def booking(request):
    if request.method == 'POST':
        tbl_booking.objects.create(booking_name=request.POST["booking_name"])
    return JsonResponse({'msg':"Data inserted"})
@csrf_exempt
def place(request):
    if request.method == 'POST':
        tbl_place.objects.create(place_name=request.POST["place_name"])
    return JsonResponse({'msg':"Data inserted"})
@csrf_exempt
def customer(request):
    if request.method == 'POST':
        tbl_customer.objects.create(customer_name=request.POST["customer_name"])
    return JsonResponse({'msg':"Data inserted"})
@csrf_exempt
def complaint(request):
    if request.method == 'POST':
        tbl_complaint.objects.create(complaint_name=request.POST["complaint_name"])
    return JsonResponse({'msg':"Data inserted"})

