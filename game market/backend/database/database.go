package database

import (
	"context"
	"log"

	"gamepazar/config"

	"go.mongodb.org/mongo-driver/mongo"
	"go.mongodb.org/mongo-driver/mongo/options"
)

var (
	DB          *mongo.Database
	Client      *mongo.Client
	UsersCol    *mongo.Collection
	ListingsCol *mongo.Collection
	OrdersCol   *mongo.Collection
)

func Connect(ctx context.Context) error {
	uri := config.GetMongoURI()
	client, err := mongo.Connect(ctx, options.Client().ApplyURI(uri))
	if err != nil {
		return err
	}
	if err := client.Ping(ctx, nil); err != nil {
		return err
	}
	Client = client
	DB = client.Database("gamepazar")
	UsersCol = DB.Collection("users")
	ListingsCol = DB.Collection("listings")
	OrdersCol = DB.Collection("orders")
	log.Println("MongoDB bağlantısı başarılı.")
	return nil
}

func Disconnect() {
	if Client != nil {
		if err := Client.Disconnect(context.Background()); err != nil {
			log.Printf("MongoDB disconnect hatası: %v", err)
		}
	}
}
