
from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["mindcare"]
users = db["users"]
assessments = db["assessments"]
