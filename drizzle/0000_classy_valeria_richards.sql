CREATE TABLE `games` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`category` varchar(255) NOT NULL,
	`image` text NOT NULL,
	`is_available` boolean NOT NULL DEFAULT true,
	CONSTRAINT `games_id` PRIMARY KEY(`id`)
);
