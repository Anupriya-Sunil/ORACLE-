from turtle import title
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from server.models import *
import json
from django.db.models import F
from django.db.models import Sum

# def clean(data):
#     for item in data:
#         item.update({k.split('__')[-1]: item.pop(k) for k in list(item.keys()) if '__' in k})
#     return data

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
    placedata=list(tbl_place.objects.values("id",'place_name', 'district__id', district_name=F('district__district_name')))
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
        data=json.loads(request.body)
        placeOne=tbl_place.objects.get(id=eid)
        placeOne.place_name=data["place_name"]
        placeOne.district=tbl_district.objects.get(id=data["district_id"])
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
 if request.method=="POST":
    data=json.loads(request.body)
    email=data['email']
    password=data['password']
    userdata=tbl_shop.objects.filter(shop_email=email,shop_password=password).first()
    admindata=tbl_admin.objects.filter(admin_email=email,admin_password=password).first()
    if userdata:
        return JsonResponse({'id':userdata.id,'role':"shop"})
    elif admindata:
        return JsonResponse({'id':admindata.id,'role':"admin"})
    else:
        return JsonResponse({"msg":"invalid email or password"})
    


@csrf_exempt
def Brand(request):
    branddata=list(tbl_brand.objects.values())
    if request.method == 'POST':
        data=json.loads(request.body)
        tbl_brand.objects.create(brand_name=data["brand_name"])
    return JsonResponse({'msg':"Data inserted",'branddata':branddata})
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
    productdata=list(tbl_product.objects.values(
        *[p.name for p in tbl_product._meta.fields],
        brand_name = F('brand__brand_name'),
        category_name = F('category__category_name')
    ))
    if request.method == 'POST':
        name=request.POST['name']
        details=request.POST['details']
        photo=request.FILES['photo']
        price=request.POST['price']
        status=request.POST['status']
        category_id =tbl_category.objects.get(id=request.POST['category_id'])
        brand_id =tbl_brand.objects.get(id=request.POST['brand_id'])
        tbl_product.objects.create(product_name=name,product_details=details,product_photo=photo,product_price=price,product_status=status,category=category_id,brand=brand_id)
        return JsonResponse({'msg':"Data inserted",'productdata':productdata})
    else:
        return JsonResponse({'productdata':productdata})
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
def Shop(request):
    shopdata=list(tbl_shop.objects.values(
        *[s.name for s in tbl_shop._meta.fields],
        place_name = F('place__place_name')
    ))
    if request.method == 'POST':
        name=request.POST['name']
        email=request.POST['email']
        password=request.POST['password']
        location=request.POST['address']
        photo=request.FILES['photo']
        license=request.FILES['license']
        place_id =tbl_place.objects.get(id=request.POST['place_id'])
        tbl_shop.objects.create(shop_name=name,shop_location=location,shop_photo=photo,shop_license=license,place=place_id,shop_email=email,shop_password=password)
        return JsonResponse({'msg':"Data inserted",'shopdata':shopdata})
    else:
        return JsonResponse({'shopdata':shopdata})
@csrf_exempt
def ShopGetById(request,id):
    shopdata=list(tbl_shop.objects.values().filter(id=id))
    return JsonResponse({'shopdata':shopdata[0]})
@csrf_exempt
def Deleteshop(request,sid):
    if request.method == 'DELETE': 
       tbl_shop.objects.get(id=sid).delete()
    return JsonResponse({'msg':"Data deleted...."})
@csrf_exempt
def Editshop(request,eid):
    shopdata=list(tbl_shop.objects.values())
    if request.method == 'PUT':
        shopOne=tbl_shop.objects.get(id=eid)
        data=json.loads(request.body)
        shopOne.shop_name=data["shop_name"]
        shopOne.shop_email=data["shop_email"]
        shopOne.shop_location=data["shop_location"]
        shopOne.save()
        shopdata=list(tbl_shop.objects.values())
        return JsonResponse({'msg':"Profile Updated",'shopdata':shopdata})
    else:
        return JsonResponse({'shopdata':shopdata})
@csrf_exempt
def Shopproduct(request):
    shopproductdata=list(tbl_shopproduct.objects.values())
    if request.method == 'POST':
       
        shop_id = tbl_shop.objects.get(id=request.POST['shop_id'])
        product_id = tbl_product.objects.get(id=request.POST['product_id'])
        tbl_shopproduct.objects.create( shop=shop_id, product=product_id)
        return JsonResponse({'msg':"Data inserted", 'shopproductdata':shopproductdata})
    else:
        return JsonResponse({'shopproductdata':shopproductdata})
@csrf_exempt
def ShopproductFetch(request,id):
    if request.method == 'GET':
        shopproductdata = tbl_shopproduct.objects.filter(shop_id=id)
        productdata=[]
        for sp in shopproductdata:
            total_stock = tbl_stock.objects.filter(shopproduct=sp.id).aggregate(total=Sum('stock_qty'))['total']
            total_cart = tbl_bookingitem.objects.filter(shopproduct=sp.id,booking__booking_status=1).aggregate(total=Sum('bookingitem_qty'))['total']
            # print(total_stock)
            # print(total_cart)
            if total_stock is None:
                    total_stock = 0
            if total_cart is None:
                    total_cart = 0
            total =  total_stock - total_cart
            productdata.append({
                "id": sp.id,
                "product_name": sp.product.product_name,
                "available_stock": total
            })
        return JsonResponse({'shopproductdata': productdata,})
    if request.method == 'POST':
        data = json.loads(request.body)
        shop_id = data.get('shop_id')
        product_id = data.get('product_id')
        shop = tbl_shop.objects.get(id=shop_id)
        product = tbl_product.objects.get(id=product_id)
        tbl_shopproduct.objects.create( shop=shop,product=product)
        shopproductdata = list(tbl_shopproduct.objects.values('id','product__product_name'))
        return JsonResponse({'msg': 'Data inserted', 'shopproductdata': shopproductdata})
@csrf_exempt
def Deleteshopproduct(request,xid):
    if request.method == 'DELETE': 
        tbl_shopproduct.objects.get(id=xid).delete()
    return JsonResponse({'msg':"Data deleted...."})
@csrf_exempt
def Editshopproduct(request,eid):
    shopproductdata=list(tbl_shopproduct.objects.values())
    if request.method == 'PUT':
        shopproductOne=tbl_shopproduct.objects.get(id=eid)
        data=json.loads(request.body)
        shopproductOne.shop=data["shop"]
        shopproductOne.save()
        shopproductdata=list(tbl_shopproduct.objects.values())
        return JsonResponse({'msg':"Data inserted",'shopproductdata':shopproductdata})
    else:
        return JsonResponse({'shopproductdata':shopproductdata})
@csrf_exempt
def stock(request):
    # GET: /stock/?shopproduct_id=5
    if request.method == 'GET':
        shopproduct_id = request.GET.get("shopproduct_id")

        qs = tbl_stock.objects.all()

        if shopproduct_id:
            qs = qs.filter(shopproduct_id=shopproduct_id)

        stockdata = list(
            qs.annotate(
                product_name=F("shopproduct__product__product_name")
            ).values("id", "product_name", "stock_qty", "stock_date")
        )
        return JsonResponse({'stockdata': stockdata})

    # POST
    if request.method == 'POST':
        data = json.loads(request.body)

        shopproduct_id = data.get("shopproduct_id")
        stock_qty = data.get("stock_qty")
        stock_date = data.get("stock_date")

        if not shopproduct_id or not stock_qty or not stock_date:
            return JsonResponse({"msg": "Missing fields"}, status=400)

        shopproduct_obj = tbl_shopproduct.objects.get(id=shopproduct_id)

        tbl_stock.objects.create(
            shopproduct=shopproduct_obj,
            stock_qty=stock_qty,
            stock_date=stock_date
        )

        return JsonResponse({"msg": "Data inserted"})

    return JsonResponse({"msg": "Invalid request"}, status=405)


@csrf_exempt
def Deletestock(request, zid):
    if request.method == 'DELETE':
        tbl_stock.objects.filter(id=zid).delete()
        return JsonResponse({'msg': "Data deleted...."})
    return JsonResponse({"msg": "Invalid request"}, status=405)


@csrf_exempt
def Editstock(request, eid):
    if request.method == 'PUT':
        stockOne = tbl_stock.objects.get(id=eid)
        data = json.loads(request.body)

        stockOne.stock_qty = data.get("stock_qty", stockOne.stock_qty)
        stockOne.stock_date = data.get("stock_date", stockOne.stock_date)
        stockOne.save()

        return JsonResponse({'msg': "Data updated"})
    return JsonResponse({"msg": "Invalid request"}, status=405)


@csrf_exempt
def Customer(request):
    customerdata=list(tbl_customer.objects.values())
    if request.method == 'POST':
        customer_name=request.POST['customer_name']
        customer_contact=request.POST['customer_number']
        customer = tbl_customer.objects.filter(customer_contact=customer_contact).first()
        if customer:
            return JsonResponse({"userId":customer.id})
        else:
            customer = tbl_customer.objects.create(customer_name=customer_name,  customer_contact=customer_contact)
            return JsonResponse({'userId':customer.id})
    else:
        return JsonResponse({'customerdata':customerdata})
@csrf_exempt
def Deletecustomer(request,kid):
    if request.method == 'DELETE': 
       tbl_customer.objects.get(id=kid).delete()
    return JsonResponse({'msg':"Data deleted...."})
@csrf_exempt
def Editcustomer(request,eid):
    customerdata=list(tbl_customer.objects.values())
    if request.method == 'PUT':
        customerOne=tbl_customer.objects.get(id=eid)
        data=json.loads(request.body)
        customerOne.customer_name=data["customer_name"]
        customerOne.save()
        customerdata=list(tbl_customer.objects.values())
        return JsonResponse({'msg':"Data inserted",'customerdata':customerdata})
    else:
        return JsonResponse({'customerdata':customerdata})
@csrf_exempt
def Complaint(request):
    complaintdata=list(tbl_complaint.objects.values())
    if request.method == 'POST':
        complaint_title=request.POST['complaint_title']
        complaint_content=request.POST['complaint_content']
        shop_id =tbl_shop.objects.get(id=request.POST['shop_id'])
        tbl_complaint.objects.create(complaint_title=complaint_title,complaint_content=complaint_content,shop=shop_id)
        return JsonResponse({'msg':"Data inserted",'complaintdata':complaintdata})
    else:
        return JsonResponse({'complaintdata':complaintdata})
@csrf_exempt
def Reply(request,rid):
    complaintdata=list(tbl_complaint.objects.values())
    if request.method == 'PUT':
        complaintOne=tbl_complaint.objects.get(id=rid)
        data=json.loads(request.body)
        complaintOne.complaint_reply=data["complaint_reply"]
        complaintOne.complaint_status=1
        complaintOne.save()
        complaintdata=list(tbl_complaint.objects.values())
        return JsonResponse({'msg':"Data inserted",'complaintdata':complaintdata})
    else:
        return JsonResponse({'complaintdata':complaintdata})
@csrf_exempt
def Deletecomplaint(request,gid):
    if request.method == 'DELETE': 
       tbl_complaint.objects.get(id=gid).delete()
    return JsonResponse({'msg':"Data deleted...."})
@csrf_exempt
def Editcomplaint(request,eid):
    complaintdata=list(tbl_complaint.objects.values())
    if request.method == 'PUT':
        complaintOne=tbl_complaint.objects.get(id=eid)
        data=json.loads(request.body)
        complaintOne.complaint_title=data["complaint_title"]
        complaintOne.save()
        complaintdata=list(tbl_complaint.objects.values())
        return JsonResponse({'msg':"Data inserted",'complaintdata':complaintdata})
    else:
        return JsonResponse({'complaintdata':complaintdata})

@csrf_exempt
def ChangePassword(request,sid):
    shopdata=list(tbl_shop.objects.values())
    if request.method == 'PUT':
        shopOne=tbl_shop.objects.get(id=sid)
        data=json.loads(request.body)
        shopOne.shop_password=data["shop_password"]
        shopOne.save()
        shopdata=list(tbl_shop.objects.values())
        return JsonResponse({'msg':"Password Updated",'shopdata':shopdata})
    else:
        return JsonResponse({'shopdata':shopdata})
    
@csrf_exempt
def add_to_cart(request):
    if request.method == "POST":
        data = json.loads(request.body)
        customer = tbl_customer.objects.get(id=data['customer_id'])
        shopproduct = tbl_shopproduct.objects.get(id=data['shopproduct_id'])
        booking = tbl_booking.objects.filter(
            customer=customer,
            booking_status=0
        ).first()
        if booking:

            item = tbl_bookingitem.objects.filter(
                booking=booking,
                shopproduct=shopproduct
            ).first()
            if item:
                item.bookingitem_qty += 1
                item.save()
                return JsonResponse({'msg': 'Quantity updated'})
            else:
                tbl_bookingitem.objects.create(
                    booking=booking,
                    shopproduct=shopproduct,
                    bookingitem_qty=1,
                    bookingitem_price=shopproduct.product.product_price
                )
                return JsonResponse({'msg': 'Added to cart'})
        else:
            booking = tbl_booking.objects.create(
                customer=customer,
                booking_status=0,
                booking_amount=0
            )
            tbl_bookingitem.objects.create(
                booking=booking,
                shopproduct=shopproduct,
                bookingitem_price=shopproduct.product.product_price
            )
            return JsonResponse({'msg': 'Added to cart'})

def view_cart(request, cid):

    booking = tbl_booking.objects.filter(
        customer_id=cid,
        booking_status=0
    ).first()

    if not booking:
        return JsonResponse({'cart': [], 'total': 0})

    items = tbl_bookingitem.objects.filter(booking=booking).values(
        'id',
        'bookingitem_qty',
        'bookingitem_price',
        'shopproduct__product__product_name'
    )

    total = 0
    for i in items:
        total += i['bookingitem_qty'] * int(i['bookingitem_price'])

    return JsonResponse({
        'cart': list(items),
        'total': total
    })

@csrf_exempt
def cart_delete(request, item_id):
    if request.method == "DELETE":
        tbl_bookingitem.objects.filter(id=item_id).delete()
        return JsonResponse({'msg': 'Item removed'})

@csrf_exempt
def cart_increase(request, item_id):
    if request.method == "POST":
        item = tbl_bookingitem.objects.get(id=item_id)
        total_stock = tbl_stock.objects.filter(shopproduct=item.shopproduct.id).aggregate(total=Sum('stock_qty'))['total']
        total_cart = tbl_bookingitem.objects.filter(shopproduct=item.shopproduct.id,booking__booking_status=1).aggregate(total=Sum('bookingitem_qty'))['total']
        # print(total_stock)
        # print(total_cart)
        if total_stock is None:
                total_stock = 0
        if total_cart is None:
                total_cart = 0
        total =  total_stock - total_cart
        if item.bookingitem_qty >= total:
            return JsonResponse({'pip': 'No more stock available','stock':True})
        else:
            item.bookingitem_qty += 1
            item.save()
            return JsonResponse({'msg': 'Quantity increased'})

@csrf_exempt
def cart_decrease(request, item_id):
    if request.method == "POST":
        item = tbl_bookingitem.objects.get(id=item_id)

        if item.bookingitem_qty > 1:
            item.bookingitem_qty -= 1
            item.save()
        else:
            item.delete()

        return JsonResponse({'msg': 'Quantity updated'})

@csrf_exempt
def checkout(request, customer_id):
    booking = tbl_booking.objects.get(
        customer_id=customer_id,
        booking_status=0
    )
    data = json.loads(request.body)
    booking.booking_amount = data['amount']
    booking.booking_status = 1
    booking.save()
    return JsonResponse({
        "status": "success",
        "message": "Payment completed",
        "bookingId": booking.id
    })

@csrf_exempt
def bills(request, bookingid):
    bookings = tbl_booking.objects.filter(id=bookingid).values(
        'id',
        'customer__customer_name',
        'customer__customer_contact',
        'booking_amount',
        'booking_date'
    )
    carts = tbl_bookingitem.objects.filter(booking_id=bookingid).values(
        'shopproduct__product__product_name',
        'shopproduct__shop__shop_name',
        'shopproduct__shop__shop_location',
        'shopproduct__shop__shop_email',
        'bookingitem_qty',
        'bookingitem_price'
    )

    return JsonResponse({'bookings': list(bookings), 'carts': list(carts)})



@csrf_exempt
def shop_bookings(request, sid):
    if request.method == "GET":
        # bookingitem -> shopproduct -> shop == sid
        qs = tbl_bookingitem.objects.filter(shopproduct__shop_id=sid)

        # group by booking (unique bookings)
        bookings = list(
            qs.values(
                "booking_id",
                "booking__booking_date",
                "booking__booking_amount",
                "booking__booking_status",
                "booking__customer__id",
                "booking__customer__customer_name",
                "booking__customer__customer_contact",
            ).distinct()
        )

        return JsonResponse({"bookings": bookings})

    return JsonResponse({"msg": "Invalid request"}, status=405)


# ---------------------------------------------------------
# SHOP: VIEW ONE BOOKING ITEMS (Only for that shop)
# GET: /shop_booking_items/<int:sid>/<int:bid>
# ---------------------------------------------------------
@csrf_exempt
def shop_booking_items(request, sid, bid):
    if request.method == "GET":
        items_qs = tbl_bookingitem.objects.filter(
            booking_id=bid,
            shopproduct__shop_id=sid
        ).annotate(
            product_name=F("shopproduct__product__product_name"),
            product_price=F("shopproduct__product__product_price"),
            shop_name=F("shopproduct__shop__shop_name"),
        ).values(
            "id",
            "bookingitem_qty",
            "bookingitem_price",
            "product_name",
            "product_price",
            "shop_name",
        )

        items = list(items_qs)

        total = 0
        for x in items:
            try:
                total += int(x["bookingitem_price"]) * int(x["bookingitem_qty"])
            except:
                pass

        booking_info = tbl_booking.objects.filter(id=bid).values(
            "id",
            "booking_date",
            "booking_amount",
            "booking_status",
            "customer__customer_name",
            "customer__customer_contact"
        ).first()

        return JsonResponse({
            "booking": booking_info,
            "items": items,
            "shop_total": total
        })

    return JsonResponse({"msg": "Invalid request"}, status=405)