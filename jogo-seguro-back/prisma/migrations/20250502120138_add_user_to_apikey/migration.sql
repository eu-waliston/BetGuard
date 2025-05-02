/*
  Warnings:

  - You are about to drop the column `user_id` on the `ApiKey` table. All the data in the column will be lost.
  - Added the required column `userId` to the `ApiKey` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `ApiKey` DROP FOREIGN KEY `ApiKey_user_id_fkey`;

-- DropIndex
DROP INDEX `ApiKey_user_id_idx` ON `ApiKey`;

-- AlterTable
ALTER TABLE `ApiKey` DROP COLUMN `user_id`,
    ADD COLUMN `userId` INTEGER NOT NULL;

-- CreateIndex
CREATE INDEX `ApiKey_userId_idx` ON `ApiKey`(`userId`);

-- AddForeignKey
ALTER TABLE `ApiKey` ADD CONSTRAINT `ApiKey_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
