from django.urls import path
from server import views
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

    path('User/',views.user),
    path('Admin/',views.Admin),
    path('Deleteadmin/<int:did>',views.Deleteadmin),
    path('Editadmin/<int:eid>',views.Editadmin),
    path('Login/',views.Login),

    path('Brand/',views.brand),
    path('Deletebrand/<int:bid>',views.Deletebrand),
    path('Editbrand/<int:eid>',views.Editbrand),


    path('Product/',views.product),
    path('Deleteproduct/<int:pid>',views.Deleteproduct),
    path('Editproduct/<int:eid>',views.Editproduct),


    path('shop/',views.shop),
    path('Deleteshop/<int:sid>',views.Deleteshop),
    path('Editshop/<int:eid>',views.Editshop),


    path('shopproduct/',views.shopproduct),
    path('Deleteshopproduct/<int:xid>',views.Deleteshopproduct),
    path('Editshopproduct/<int:eid>',views.Editcategory),


    path('stock/',views.stock),
    path('Deletecategory/<int:zid>',views.Deletecategory),
    path('Editcategory/<int:eid>',views.Editcategory),


    path('booking/',views.booking),
     path('Deletecategory/<int:gid>',views.Deletecategory),
    path('Editcategory/<int:eid>',views.Editcategory),


    path('place/',views.place),
     path('Deletecategory/<int:fid>',views.Deletecategory),
    path('Editcategory/<int:eid>',views.Editcategory),


    path('customer/',views.customer),
     path('Deletecategory/<int:kid>',views.Deletecategory),
    path('Editcategory/<int:eid>',views.Editcategory),


    path('complaint/',views.complaint),
     path('Deletecategory/<int:rid>',views.Deletecategory),
    path('Editcategory/<int:eid>',views.Editcategory),
]
