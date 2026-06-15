CREATE TABLE `certificationReviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`certificationId` int NOT NULL,
	`certificationName` varchar(255) NOT NULL,
	`rating` int NOT NULL,
	`review` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `certificationReviews_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `quizResponses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`experience` varchar(50) NOT NULL,
	`budget` varchar(50) NOT NULL,
	`timeframe` varchar(50) NOT NULL,
	`focus` varchar(100) NOT NULL,
	`goal` varchar(100) NOT NULL,
	`recommendedCertifications` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `quizResponses_id` PRIMARY KEY(`id`)
);
