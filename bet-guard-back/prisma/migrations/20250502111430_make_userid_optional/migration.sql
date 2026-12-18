-- AlterTable
ALTER TABLE `ApiKey` ADD COLUMN `user_id` INTEGER NULL;

-- CreateIndex
CREATE INDEX `ApiKey_user_id_idx` ON `ApiKey`(`user_id`);
