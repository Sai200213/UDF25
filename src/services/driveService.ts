/**
 * DRIVE SERVICE - CLOUD MIGRATED
 * All Google Drive & Sheets operations run strictly server-side via Google Cloud Functions.
 * Client-side Google Apps Script webhook calls have been completely decommissioned.
 */
import { httpsCallable } from 'firebase/functions';
import { functions } from '../firebase/config';
import log from "@/src/utils/logger";

/** @deprecated Server-managed via Cloud Storage + syncEmployeeToGoogleDriveServer. */
export const uploadToDrive = async (_file: File, _employeeName: string, _operationName: string, _uniqueId?: string): Promise<string> => {
    log.log("[DRIVE_SERVICE] uploadToDrive bypassed: files are stored in Google Cloud Storage and streamed to Drive via Cloud Functions.");
    return '';
};

/** @deprecated Server-managed via permanentDeleteEmployeeServer / restoreRecycleBinServer / Cloud Functions. */
export const moveEmployeeFolder = async (employeeName: string, _uniqueId: string, action: string, _folderName?: string): Promise<void> => {
    log.log(`[DRIVE_SERVICE] Folder move action "${action}" bypassed for: ${employeeName} (server-managed).`);
};

/** @deprecated Server-managed via deleteEmployee / softDelete Cloud Functions. */
export const moveEmployeeFolderToRecycleBin = async (employeeName: string, uniqueId: string, folderName?: string): Promise<void> => {
    await moveEmployeeFolder(employeeName, uniqueId, 'delete_employee', folderName);
};

/** @deprecated Server-managed via restoreRecycleBinServer Cloud Function. */
export const restoreEmployeeFolderFromRecycleBin = async (employeeName: string, uniqueId: string, folderName?: string): Promise<void> => {
    await moveEmployeeFolder(employeeName, uniqueId, 'restore_employee', folderName);
};

/** @deprecated Server-managed via permanentDeleteEmployeeServer Cloud Function. */
export const permanentDeleteEmployeeFolder = async (employeeName: string, _uniqueId: string, _folderName?: string): Promise<void> => {
    log.log(`[DRIVE_SERVICE] Permanent delete bypassed for: ${employeeName} (server-managed).`);
};

export const renameEmployeeFolder = async (oldName: string, newName: string, recordId?: string): Promise<void> => {
    log.log(`[DRIVE_SERVICE] Renaming folder: ${oldName} -> ${newName} (server-managed).`);
    const resolvedId = recordId || newName.split(' - ')[0]?.trim() || newName;
    if (!resolvedId) return;
    await syncEmployeeToGoogleDrive(resolvedId, 'employee');
};

export const approveEmployeeFolder = async (oldFolderName: string, newFolderName: string, recordId?: string): Promise<void> => {
    log.log(`[DRIVE_SERVICE] Approve folder: ${oldFolderName} -> ${newFolderName}`);
    const resolvedId = recordId || (newFolderName ? newFolderName.split(' - ')[0]?.trim() || newFolderName : '');
    if (!resolvedId) return;
    await syncEmployeeToGoogleDrive(resolvedId, 'employee');
};

export const createEmployeeFolder = async (employeeName: string, uniqueId: string): Promise<void> => {
    log.log(`[DRIVE_SERVICE] createEmployeeFolder for ${employeeName} (${uniqueId})`);
    if (!uniqueId) return;
    await syncEmployeeToGoogleDrive(uniqueId, 'employee');
};

/** @deprecated Server-managed via rejoinEmployeeServer Cloud Function. */
export const copyFolderContents = async (_sourceFolderName: string, _targetFolderName: string): Promise<void> => {
    log.log("[DRIVE_SERVICE] copyFolderContents bypassed (server-managed).");
};

/** @deprecated Server-managed via rejoinEmployeeServer Cloud Function. */
export const copySpecificSubfolders = async (_sourceFolderName: string, _targetFolderName: string, _foldersToCopy: string[]): Promise<void> => {
    log.log("[DRIVE_SERVICE] copySpecificSubfolders bypassed (server-managed).");
};

/** @deprecated Server-managed via syncEmployeeToGoogleDriveServer. */
export const syncFolderInDrive = async (_employeeName: string, _employeeId: string, currentFolder?: string): Promise<string> => {
    return currentFolder || '';
};

/** @deprecated Server-managed via syncSubmissionToSheetsServer Cloud Function. */
export const submitToGoogleForm = async (_formData: any, _email?: string | null): Promise<void> => {
    log.log("[DRIVE_SERVICE] submitToGoogleForm bypassed: handled server-side via syncSubmissionToSheetsServer.");
};

export const syncEmployeeToGoogleDrive = async (recordId: string, targetType?: string) => {
    const fn = httpsCallable<{ recordId: string; targetType?: string }, { success: boolean; count: number; folderUrl?: string }>(functions, 'syncEmployeeToGoogleDriveServer');
    return await fn({ recordId, targetType });
};

export const syncSubmissionToSheets = async (submissionId: string) => {
    const fn = httpsCallable<{ submissionId: string }, { success: boolean; status?: string }>(functions, 'syncSubmissionToSheetsServer');
    return await fn({ submissionId });
};
