CREATE TABLE `savedCertifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`certificationId` int NOT NULL,
	`certificationName` varchar(255) NOT NULL,
	`savedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `savedCertifications_id` PRIMARY KEY(`id`)
);
