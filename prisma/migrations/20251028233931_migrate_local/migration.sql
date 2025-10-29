-- DropForeignKey
ALTER TABLE `categorys` DROP FOREIGN KEY `Categorys_games_id_fkey`;

-- DropForeignKey
ALTER TABLE `items` DROP FOREIGN KEY `Items_category_id_fkey`;

-- DropForeignKey
ALTER TABLE `orders` DROP FOREIGN KEY `Orders_item_id_fkey`;

-- DropForeignKey
ALTER TABLE `transactions` DROP FOREIGN KEY `Transactions_id_user_fkey`;

-- DropIndex
DROP INDEX `Categorys_games_id_fkey` ON `categorys`;

-- DropIndex
DROP INDEX `Items_category_id_fkey` ON `items`;

-- DropIndex
DROP INDEX `Orders_item_id_fkey` ON `orders`;

-- DropIndex
DROP INDEX `Transactions_id_user_fkey` ON `transactions`;

-- CreateTable
CREATE TABLE `UserRelation` (
    `userId` INTEGER NOT NULL,
    `transactionId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`userId`, `transactionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gamesRelation` (
    `gameId` INTEGER NOT NULL,
    `categoryId` INTEGER NOT NULL,
    `itemsId` INTEGER NOT NULL,
    `orderId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`gameId`, `categoryId`, `itemsId`, `orderId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `UserRelation` ADD CONSTRAINT `UserRelation_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserRelation` ADD CONSTRAINT `UserRelation_transactionId_fkey` FOREIGN KEY (`transactionId`) REFERENCES `Transactions`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gamesRelation` ADD CONSTRAINT `gamesRelation_gameId_fkey` FOREIGN KEY (`gameId`) REFERENCES `Games`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gamesRelation` ADD CONSTRAINT `gamesRelation_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `Categorys`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gamesRelation` ADD CONSTRAINT `gamesRelation_itemsId_fkey` FOREIGN KEY (`itemsId`) REFERENCES `Items`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gamesRelation` ADD CONSTRAINT `gamesRelation_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `Orders`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
