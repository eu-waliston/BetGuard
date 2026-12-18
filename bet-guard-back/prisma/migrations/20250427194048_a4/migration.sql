/*
  Warnings:

  - You are about to alter the column `user_id` on the `questionarios` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.

*/
-- AlterTable
ALTER TABLE `questionarios` MODIFY `user_id` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `questionarios` ADD CONSTRAINT `questionarios_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
