from django.urls import path
from server import views
from django.conf.urls.static import static
from django.conf import settings
urlpatterns = [
    path('District/', views.District),
    path('Deletedistrict/<int:did>',views.Deletedistrict),
    path('Editdistrict/<int:eid>',views.Editdistrict),
    
    path('Place/',views.place),
     path('DeletePlace/<int:did>',views.Deleteplace),
    path('EditPlace/<int:eid>',views.Editplace),


    path('Category/',views.Category),
    path('Deletecategory/<int:cid>',views.Deletecategory),
    path('Editcategory/<int:eid>',views.Editcategory),
    
    path('Subcategory/',views.subcategory),
    path('Deletesubcategory/<int:cid>',views.Deletesubcategory),
    path('Editsubcategory/<int:eid>',views.Editsubcategory),

  
    path('Admin/',views.Admin),
    path('Deleteadmin/<int:did>',views.Deleteadmin),
    path('Editadmin/<int:eid>',views.Editadmin),
    path('Login/',views.Login),

    path('Brand/',views.Brand),
    path('Deletebrand/<int:bid>',views.Deletebrand),
    path('Editbrand/<int:eid>',views.Editbrand),


    path('Product/',views.product),
    path('Deleteproduct/<int:pid>',views.Deleteproduct),
    path('Editproduct/<int:eid>',views.Editproduct),


    path('Shop/',views.Shop),
    path('ShopGetById/<int:id>',views.ShopGetById),
    path('Deleteshop/<int:sid>',views.Deleteshop),
    path('Editshop/<int:eid>',views.Editshop),


    path('Shopproduct/',views.Shopproduct),
    path('ShopproductFetch/<int:id>/',views.ShopproductFetch),
    path('Deleteshopproduct/<int:xid>',views.Deleteshopproduct),
    path('Editshopproduct/<int:eid>',views.Editcategory),


    path('stock/', views.stock),
    path('Deletestock/<int:zid>', views.Deletestock),
    path('Editstock/<int:eid>', views.Editstock),

    path('Customer/',views.Customer),
    path('Deletecustomer/<int:kid>',views.Deletecustomer),
    path('Editcustomer/<int:eid>',views.Editcustomer),


    path('Complaint/',views.Complaint),
    path('Reply/<int:rid>',views.Reply),
    path('Deletecomplaint/<int:gid>',views.Deletecomplaint),
    path('Editcomplaint/<int:eid>',views.Editcomplaint),
    path('ChangePassword/<int:sid>',views.ChangePassword),

    path('add-to-cart/', views.add_to_cart, name='add_to_cart'),

    path('view-cart/<int:cid>/', views.view_cart, name='view_cart'),
    path('cart-delete/<int:item_id>/', views.cart_delete, name='cart_delete'),
    path('cart-increase/<int:item_id>/', views.cart_increase, name='cart_increase'),
    path('cart-decrease/<int:item_id>/', views.cart_decrease, name='cart_decrease'),
    path('checkout/<int:customer_id>/', views.checkout, name='checkout'),
    path('bills/<int:bookingid>/', views.bills, name='bills'),


    path("shop_bookings/<int:sid>", views.shop_bookings),
path("shop_booking_items/<int:sid>/<int:bid>", views.shop_booking_items),

]
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL,
                          document_root=settings.MEDIA_ROOT)