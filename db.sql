-- MySQL dump 10.13  Distrib 8.0.16, for Win64 (x86_64)
--
-- Host: localhost    Database: food_order
-- ------------------------------------------------------
-- Server version	8.0.16

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
 SET NAMES utf8mb4 ;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admin`
--

DROP TABLE IF EXISTS `admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
 SET character_set_client = utf8mb4 ;
CREATE TABLE `admin` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `password` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin`
--

LOCK TABLES `admin` WRITE;
/*!40000 ALTER TABLE `admin` DISABLE KEYS */;
/*!40000 ALTER TABLE `admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
 SET character_set_client = utf8mb4 ;
CREATE TABLE `admins` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'admin@gmail.com','admin123');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `food_items`
--

DROP TABLE IF EXISTS `food_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
 SET character_set_client = utf8mb4 ;
CREATE TABLE `food_items` (
  `price` double NOT NULL,
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `image_url` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=60 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `food_items`
--

LOCK TABLES `food_items` WRITE;
/*!40000 ALTER TABLE `food_items` DISABLE KEYS */;
INSERT INTO `food_items` VALUES (200,3,'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&q=80','Pasta'),(130,17,'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=400&q=80','Ice Cream Sundae'),(200,21,'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&q=80','Pasta'),(160,31,'https://images.unsplash.com/photo-1606313564200-e75d5e30476c','Chocolate Cake'),(80,33,'https://bakerspointkenya.com/wp-content/uploads/2022/03/Peri-Peri-Fries.png','peri peri fries'),(120,34,'https://static.vecteezy.com/system/resources/previews/015/933/204/large_2x/puran-poli-puran-roti-holige-obbattu-or-bobbattlu-is-indian-sweet-flatbread-from-maharashtra-free-photo.jpg','puranpoli'),(80,35,'https://static.vecteezy.com/system/resources/previews/038/947/747/large_2x/ai-generated-paper-masala-dosa-is-a-south-indian-meal-served-with-sambhar-and-coconut-chutney-over-fresh-banana-leaf-selective-focus-photo.jpg','Dosa'),(60,36,'https://static.toiimg.com/photo/68631114.cms','Idali'),(100,37,'https://www.shutterstock.com/image-photo/burger-tomateoes-lettuce-pickles-on-600nw-2309539129.jpg','Burger'),(150,38,'https://static.vecteezy.com/system/resources/previews/030/660/303/large_2x/pizza-with-white-background-high-quality-ultra-hd-free-photo.jpg','Pizza'),(120,39,'https://news24online.com/wp-content/uploads/2022/12/Veg-Manchurian-Recipe.jpg','Veg Manchurian'),(140,40,'https://tse4.mm.bing.net/th/id/OIP.AQetnd7zjQTeMdz0-XrgJgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3','Pavbhaji'),(120,41,'https://www.vegrecipesofindia.com/wp-content/uploads/2014/01/grilled-sandwich-2.jpg','Sandwich'),(120,42,'https://img.freepik.com/premium-photo/veg-fried-momos-with-red-chutney-black-background-generative-ai_802140-414.jpg?w=2000','Momos'),(100,43,'https://bolnews.s3.amazonaws.com/wp-content/uploads/2020/12/2-12.jpg','Gulabjamun'),(80,44,'https://cmkt-image-prd.freetls.fastly.net/0.1.0/ps/569782/910/1154/m2/fpnw/wm1/xtf02iw3igmvchs4uflotrjlhjcwcubcsruomrw25duiixfmqdxskqezculuvcwn-.jpg?1437137001&s=f5fe799469440b31643009e3847e7f95','Cold Coffee'),(80,45,'https://tse1.mm.bing.net/th/id/OIP.6SPqazEEBDHgnMswkeHm-QHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3','Fruit Juice'),(70,46,'https://static.vecteezy.com/system/resources/previews/031/725/973/large_2x/close-up-of-sweet-ice-cream-cone-whit-various-colors-background-ai-generated-free-photo.jpg','IceCream'),(30,47,'https://fastpng.com/images/file/samosa-png-image-hd-transparent-png-c3ur5j9mf6zdtedr.png','Samosa'),(30,48,'https://www.thespruceeats.com/thmb/UdAwyWyjbZBxJ_5w71jgT8rDXAo=/2121x1414/filters:fill(auto,1)/vadapav-56ac12145f9b58b7d00a409e.jpg','Vadapav'),(45,49,'https://tse1.mm.bing.net/th/id/OIP.Rz70WN7HqMnJKd3L0DGm1gHaLH?rs=1&pid=ImgDetMain&o=7&rm=3','Butter Naan'),(140,50,'https://www.cookwithkushi.com/wp-content/uploads/2015/04/best_vegetable_biryani_recipe.jpg','Veg Biryani'),(220,51,'https://www.cubesnjuliennes.com/wp-content/uploads/2019/03/Easy-Butter-Paneer-Masala-Recipe.jpg','Panner Butter Masala'),(80,52,'https://tse1.mm.bing.net/th/id/OIP.17a39Df0s1w55F_4-to6vwHaE6?rs=1&pid=ImgDetMain&o=7&rm=3','Uttapam'),(70,53,'https://tse1.mm.bing.net/th/id/OIP.B9Vjlhq5gu1OtSIxh87GIAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3','Garlic Bread'),(200,54,'https://tse3.mm.bing.net/th/id/OIP.oZMlp-fkQyZjgNDiM8wWJAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3','Panner Tikka Pizza'),(250,55,'https://tse1.mm.bing.net/th/id/OIP.P-DY_F2IRPF8gf5RI6xr6gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3','Mushroom Biryani'),(150,56,'https://tse4.mm.bing.net/th/id/OIP.09EGa7wu6o4TJ79OWaWgJAHaGA?rs=1&pid=ImgDetMain&o=7&rm=3','Hakka Noodles'),(160,57,'https://tse1.mm.bing.net/th/id/OIP.23dsUTkMIqTBjuYXR2QzKQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3','Schezwan fried Rice'),(140,58,'https://tse4.mm.bing.net/th/id/OIP.idupfWFzwDFW6nTIqwWXTAHaF8?rs=1&pid=ImgDetMain&o=7&rm=3','Veg Spring Roll'),(90,59,'https://tse1.mm.bing.net/th/id/OIP.WQBi0m_4hgc8WXSRL-_ovAHaFH?rs=1&pid=ImgDetMain&o=7&rm=3','Regular Pizza');
/*!40000 ALTER TABLE `food_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `offers`
--

DROP TABLE IF EXISTS `offers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
 SET character_set_client = utf8mb4 ;
CREATE TABLE `offers` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `description` varchar(255) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `offers`
--

LOCK TABLES `offers` WRITE;
/*!40000 ALTER TABLE `offers` DISABLE KEYS */;
INSERT INTO `offers` VALUES (2,'20%off on all food items','holi '),(4,'Any Pizza only 100rs','New Year Offer!!');
/*!40000 ALTER TABLE `offers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_item`
--

DROP TABLE IF EXISTS `order_item`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
 SET character_set_client = utf8mb4 ;
CREATE TABLE `order_item` (
  `price` double NOT NULL,
  `quantity` int(11) NOT NULL,
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `order_id` bigint(20) DEFAULT NULL,
  `food_name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKt4dc2r9nbvbujrljv3e23iibt` (`order_id`),
  CONSTRAINT `FKt4dc2r9nbvbujrljv3e23iibt` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_item`
--

LOCK TABLES `order_item` WRITE;
/*!40000 ALTER TABLE `order_item` DISABLE KEYS */;
INSERT INTO `order_item` VALUES (200,1,1,26,'Pasta'),(140,1,2,26,'Masala Dosa'),(120,4,3,26,'Idli Sambar'),(120,1,4,27,'Idli Sambar'),(120,1,5,28,'Idli Sambar'),(150,1,6,29,'Burger'),(170,1,7,30,'Egg Fried Rice'),(120,1,8,31,'Idli Sambar'),(120,1,9,32,'Idli Sambar'),(120,1,10,33,'Idli Sambar'),(40,1,11,33,'Butter Naan'),(120,1,12,34,'Idli Sambar'),(140,1,13,35,'Masala Dosa'),(120,1,14,36,'Idli Sambar'),(140,1,15,37,'Masala Dosa'),(140,1,16,38,'Masala Dosa');
/*!40000 ALTER TABLE `order_item` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
 SET character_set_client = utf8mb4 ;
CREATE TABLE `order_items` (
  `price` double NOT NULL,
  `quantity` int(11) NOT NULL,
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `order_id` bigint(20) DEFAULT NULL,
  `food_name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKbioxgbv59vetrxe0ejfubep1w` (`order_id`),
  CONSTRAINT `FKbioxgbv59vetrxe0ejfubep1w` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (200,2,1,17,'Pasta'),(220,1,2,17,'Veg Thali'),(150,1,3,17,'Burger'),(120,1,4,NULL,'Idli Sambar'),(140,1,5,NULL,'Masala Dosa'),(200,1,6,NULL,'Pasta'),(150,1,7,NULL,'Veg Fried Rice'),(200,1,8,NULL,'Pasta'),(200,1,9,NULL,'Pasta'),(200,1,10,NULL,'Pasta'),(200,1,11,NULL,'Pasta'),(140,1,12,NULL,'Masala Dosa'),(150,1,13,NULL,'Burger');
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
 SET character_set_client = utf8mb4 ;
CREATE TABLE `orders` (
  `total_amount` double NOT NULL,
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `order_date` datetime(6) DEFAULT NULL,
  `user_id` bigint(20) DEFAULT NULL,
  `payment_status` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK32ql8ubntj5uh44ph9659tiih` (`user_id`),
  CONSTRAINT `FK32ql8ubntj5uh44ph9659tiih` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=39 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (150,2,NULL,1,NULL,'DELIVERED'),(320,3,NULL,1,NULL,'DELIVERED'),(200,13,NULL,1,NULL,'PREPARING'),(400,14,NULL,1,NULL,'PENDING'),(200,15,NULL,1,NULL,'PENDING'),(130,16,NULL,1,NULL,'PENDING'),(770,17,NULL,1,NULL,'PENDING'),(200,22,NULL,1,NULL,'PENDING'),(200,24,NULL,1,NULL,'PENDING'),(820,26,NULL,1,NULL,'DELIVERED'),(120,27,NULL,1,NULL,'PENDING'),(120,28,NULL,1,NULL,'PENDING'),(150,29,NULL,1,NULL,'PENDING'),(170,30,NULL,1,NULL,'PENDING'),(120,31,NULL,1,NULL,'PENDING'),(120,32,NULL,1,NULL,'PENDING'),(160,33,NULL,1,NULL,'PENDING'),(120,34,NULL,1,NULL,'PENDING'),(140,35,NULL,1,NULL,'PENDING'),(120,36,NULL,1,NULL,'PENDING'),(140,37,NULL,1,NULL,'PENDING'),(140,38,NULL,1,NULL,'PENDING');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
 SET character_set_client = utf8mb4 ;
CREATE TABLE `users` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'shital@123','shital','1234',NULL),(2,'sonu@123','sonu','1234',NULL),(3,'sanju@123','sanju','1234',NULL),(4,'sanjivani@123','sanjivani','1234',NULL),(5,'ss@123','ss','1234',NULL),(6,'aa@123','aa','1234',NULL),(7,'bb@123','cc','1234',NULL),(8,'mm@123','mm','1234',NULL),(9,'sa@123','sa','1234',NULL),(10,'q@123','qq','1234',NULL),(11,'rr@123','rr','1234',NULL),(12,'oo@123','oo','1234',NULL),(13,'tt@123','tt','1234',NULL),(14,'hh@123','hh','1234',NULL),(15,'qq@123','qq','1234',NULL),(16,'gg@123','gg','1234',NULL),(17,'vv@123','vv','1234',NULL),(18,'sanji@123','sanjivani','1234',NULL),(19,'nn@123','nnnn','1234',NULL),(20,'admin@gmail.com','Admin','admin123','ADMIN'),(21,'admin@123','Admin','admin123','ADMIN'),(22,'sam@123','sam','1234',NULL),(23,'manas@123','manas','1234',NULL),(24,'ram@123','ram','1234',NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-10 14:41:17
