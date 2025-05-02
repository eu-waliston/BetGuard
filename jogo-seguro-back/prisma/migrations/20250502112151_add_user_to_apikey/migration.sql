/*
  Warnings:

  - Made the column `user_id` on table `ApiKey` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `ApiKey` MODIFY `user_id` INTEGER NOT NULL;
