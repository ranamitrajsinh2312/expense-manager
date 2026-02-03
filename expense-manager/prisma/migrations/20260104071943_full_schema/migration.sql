/*
  Warnings:

  - You are about to drop the column `title` on the `expense` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `user` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[emailAddress]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `modified` to the `Expense` table without a default value. This is not possible if the table is not empty.
  - Added the required column `peopleId` to the `Expense` table without a default value. This is not possible if the table is not empty.
  - Added the required column `emailAddress` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mobileNo` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `modified` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `User_email_key` ON `user`;

-- AlterTable
ALTER TABLE `expense` DROP COLUMN `title`,
    ADD COLUMN `attachmentPath` VARCHAR(250) NULL,
    ADD COLUMN `categoryId` INTEGER NULL,
    ADD COLUMN `created` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `description` VARCHAR(500) NULL,
    ADD COLUMN `expenseDetail` VARCHAR(500) NULL,
    ADD COLUMN `modified` DATETIME(3) NOT NULL,
    ADD COLUMN `peopleId` INTEGER NOT NULL,
    ADD COLUMN `projectId` INTEGER NULL,
    ADD COLUMN `subCategoryId` INTEGER NULL,
    ALTER COLUMN `expenseDate` DROP DEFAULT;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `email`,
    ADD COLUMN `emailAddress` VARCHAR(500) NOT NULL,
    ADD COLUMN `mobileNo` VARCHAR(50) NOT NULL,
    ADD COLUMN `modified` DATETIME(3) NOT NULL,
    ADD COLUMN `profileImage` VARCHAR(500) NULL,
    MODIFY `userName` VARCHAR(250) NOT NULL,
    MODIFY `password` VARCHAR(255) NOT NULL;

-- CreateTable
CREATE TABLE `People` (
    `peopleId` INTEGER NOT NULL AUTO_INCREMENT,
    `peopleCode` VARCHAR(50) NULL,
    `password` VARCHAR(255) NOT NULL,
    `peopleName` VARCHAR(250) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `mobileNo` VARCHAR(50) NOT NULL,
    `description` VARCHAR(500) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `created` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `modified` DATETIME(3) NOT NULL,
    `userId` INTEGER NOT NULL,

    PRIMARY KEY (`peopleId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Category` (
    `categoryId` INTEGER NOT NULL AUTO_INCREMENT,
    `categoryName` VARCHAR(250) NOT NULL,
    `logoPath` VARCHAR(250) NULL,
    `isExpense` BOOLEAN NOT NULL,
    `isIncome` BOOLEAN NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `description` VARCHAR(500) NULL,
    `sequence` DECIMAL(65, 30) NULL,
    `created` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `modified` DATETIME(3) NOT NULL,
    `userId` INTEGER NOT NULL,

    PRIMARY KEY (`categoryId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SubCategory` (
    `subCategoryId` INTEGER NOT NULL AUTO_INCREMENT,
    `subCategoryName` VARCHAR(250) NOT NULL,
    `logoPath` VARCHAR(250) NULL,
    `isExpense` BOOLEAN NOT NULL,
    `isIncome` BOOLEAN NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `description` VARCHAR(500) NULL,
    `sequence` DECIMAL(65, 30) NULL,
    `created` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `modified` DATETIME(3) NOT NULL,
    `categoryId` INTEGER NOT NULL,

    PRIMARY KEY (`subCategoryId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Project` (
    `projectId` INTEGER NOT NULL AUTO_INCREMENT,
    `projectName` VARCHAR(250) NOT NULL,
    `projectLogo` VARCHAR(250) NULL,
    `projectStartDate` DATETIME(3) NULL,
    `projectEndDate` DATETIME(3) NULL,
    `projectDetail` VARCHAR(500) NULL,
    `description` VARCHAR(500) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `created` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `modified` DATETIME(3) NOT NULL,
    `userId` INTEGER NOT NULL,

    PRIMARY KEY (`projectId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Income` (
    `incomeId` INTEGER NOT NULL AUTO_INCREMENT,
    `incomeDate` DATETIME(3) NOT NULL,
    `amount` DECIMAL(65, 30) NOT NULL,
    `incomeDetail` VARCHAR(500) NULL,
    `attachmentPath` VARCHAR(250) NULL,
    `description` VARCHAR(500) NULL,
    `created` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `modified` DATETIME(3) NOT NULL,
    `peopleId` INTEGER NOT NULL,
    `categoryId` INTEGER NULL,
    `subCategoryId` INTEGER NULL,
    `projectId` INTEGER NULL,
    `userId` INTEGER NOT NULL,

    PRIMARY KEY (`incomeId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `User_emailAddress_key` ON `User`(`emailAddress`);

-- AddForeignKey
ALTER TABLE `People` ADD CONSTRAINT `People_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`userId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Category` ADD CONSTRAINT `Category_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`userId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SubCategory` ADD CONSTRAINT `SubCategory_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `Category`(`categoryId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Project` ADD CONSTRAINT `Project_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`userId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Expense` ADD CONSTRAINT `Expense_peopleId_fkey` FOREIGN KEY (`peopleId`) REFERENCES `People`(`peopleId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Expense` ADD CONSTRAINT `Expense_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `Category`(`categoryId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Expense` ADD CONSTRAINT `Expense_subCategoryId_fkey` FOREIGN KEY (`subCategoryId`) REFERENCES `SubCategory`(`subCategoryId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Expense` ADD CONSTRAINT `Expense_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `Project`(`projectId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Income` ADD CONSTRAINT `Income_peopleId_fkey` FOREIGN KEY (`peopleId`) REFERENCES `People`(`peopleId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Income` ADD CONSTRAINT `Income_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `Category`(`categoryId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Income` ADD CONSTRAINT `Income_subCategoryId_fkey` FOREIGN KEY (`subCategoryId`) REFERENCES `SubCategory`(`subCategoryId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Income` ADD CONSTRAINT `Income_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `Project`(`projectId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Income` ADD CONSTRAINT `Income_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`userId`) ON DELETE RESTRICT ON UPDATE CASCADE;
