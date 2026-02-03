package models

import (
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
)

// UC Order durumları (PUBG Mobile UC yükleme talepleri için)
const (
	OrderStatusInReview        = "İnceleniyor"
	OrderStatusContacted       = "İletişime Geçildi"
	OrderStatusWaitingPayment  = "Ödeme Bekleniyor"
	OrderStatusCompleted       = "Tamamlandı"
)

// UC Paketleri
const (
	UCPackage60   = "60"
	UCPackage325  = "325"
	UCPackage660  = "660"
	UCPackage1800 = "1800"
)

type Order struct {
	ID          primitive.ObjectID `json:"id" bson:"_id,omitempty"`
	UserID      primitive.ObjectID `json:"userId" bson:"userId"`
	Type        string             `json:"type" bson:"type"` // "uc" veya diğer
	// UC Order için alanlar
	UID         string             `json:"uid,omitempty" bson:"uid,omitempty"`         // PUBG UID
	Nickname    string             `json:"nickname,omitempty" bson:"nickname,omitempty"` // PUBG Nickname
	Phone       string             `json:"phone,omitempty" bson:"phone,omitempty"`     // İletişim telefonu
	PackageID   string             `json:"packageId,omitempty" bson:"packageId,omitempty"` // UC paket ID (60, 325, 660, 1800)
	PackageLabel string            `json:"packageLabel,omitempty" bson:"packageLabel,omitempty"` // "60 UC", "325 UC" vb.
	Amount      float64            `json:"amount" bson:"amount"` // Paket fiyatı
	Status      string             `json:"status" bson:"status"`
	AdminNote   string             `json:"adminNote,omitempty" bson:"adminNote,omitempty"`
	CreatedAt   time.Time          `json:"createdAt" bson:"createdAt"`
	UpdatedAt   time.Time          `json:"updatedAt" bson:"updatedAt"`
	CompletedAt *time.Time         `json:"completedAt,omitempty" bson:"completedAt,omitempty"`
}
