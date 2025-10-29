/*
  Warnings:

  - You are about to drop the `gamesrelation` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `userrelation` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `gamesrelation` DROP FOREIGN KEY `gamesRelation_categoryId_fkey`;

-- DropForeignKey
ALTER TABLE `gamesrelation` DROP FOREIGN KEY `gamesRelation_gameId_fkey`;

-- DropForeignKey
ALTER TABLE `gamesrelation` DROP FOREIGN KEY `gamesRelation_itemsId_fkey`;

-- DropForeignKey
ALTER TABLE `gamesrelation` DROP FOREIGN KEY `gamesRelation_orderId_fkey`;

-- DropForeignKey
ALTER TABLE `userrelation` DROP FOREIGN KEY `UserRelation_transactionId_fkey`;

-- DropForeignKey
ALTER TABLE `userrelation` DROP FOREIGN KEY `UserRelation_userId_fkey`;

-- DropTable
DROP TABLE `gamesrelation`;

-- DropTable
DROP TABLE `userrelation`;

-- AddForeignKey
ALTER TABLE `Categorys` ADD CONSTRAINT `Categorys_games_id_fkey` FOREIGN KEY (`games_id`) REFERENCES `Games`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Items` ADD CONSTRAINT `Items_category_id_fkey` FOREIGN KEY (`category_id`) REFERENCES `Categorys`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Orders` ADD CONSTRAINT `Orders_item_id_fkey` FOREIGN KEY (`item_id`) REFERENCES `Items`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Transactions` ADD CONSTRAINT `Transactions_id_user_fkey` FOREIGN KEY (`id_user`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
