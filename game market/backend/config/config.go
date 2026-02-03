package config

import "os"

func GetMongoURI() string {
	if uri := os.Getenv("MONGODB_URI"); uri != "" {
		return uri
	}
	return "mongodb://localhost:27017"
}

func GetServerAddr() string {
	if addr := os.Getenv("PORT"); addr != "" {
		return ":" + addr
	}
	return ":8080"
}

func GetJWTSecret() string {
	if secret := os.Getenv("JWT_SECRET"); secret != "" {
		return secret
	}
	return "gamepazar-jwt-secret-change-in-production"
}
