package routes

import (
	adminCtrl "gamepazar/controllers/admin"
	"gamepazar/controllers/auth"
	"gamepazar/controllers/listing"
	"gamepazar/controllers/order"
	"gamepazar/middleware"

	"github.com/gin-gonic/gin"
)

func Setup(r *gin.Engine) {
	api := r.Group("/api")
	{
		api.POST("/auth/register", auth.Register)
		api.POST("/auth/login", auth.Login)
		protected := api.Group("")
		protected.Use(middleware.AuthRequired())
		{
				protected.GET("/auth/me", auth.Me)
			protected.GET("/listings", listing.List)
			protected.GET("/listings/my", listing.MyListings)
			protected.GET("/listings/:id", listing.GetByID)
			protected.POST("/listings", listing.Create)
			protected.POST("/listings/:id/buy", listing.Buy)
			protected.POST("/orders/uc", order.CreateUC)
			protected.GET("/orders/my", order.MyOrders)
		}
		adminGroup := api.Group("/admin")
		adminGroup.Use(middleware.AuthRequired(), middleware.AdminRequired())
		{
			adminGroup.GET("/orders", order.AdminList)
			adminGroup.PATCH("/orders/:id", order.AdminUpdate)
			adminGroup.GET("/users", adminCtrl.GetUsers)
			adminGroup.PATCH("/users/:id/balance", adminCtrl.UpdateUserBalance)
			adminGroup.GET("/listings/pending", listing.AdminPendingList)
			adminGroup.PATCH("/listings/:id/approve", listing.AdminApprove)
			adminGroup.PATCH("/listings/:id/reject", listing.AdminReject)
		}
	}
}
