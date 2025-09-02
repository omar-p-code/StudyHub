import type { Table } from "dexie";
import Dexie from "dexie";

// تعريف أنواع البيانات
interface FileRecord {
   id?: number;
   name: string;
   data: ArrayBuffer;
}

interface Subject {
   id?: number;
   name: string;
   description?: string;
   exams: number[];
   teacher?: string;
   fees: number;
   details?: object;
   syllabus?: {dayOfTheWeek: ('satarday' | 'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday')[], time: (number | string), lessons?: {name: string, description?: string, complete: boolean}[], units: {name: string, description?:string, complete: boolean}[]};
}

interface Note {
   id?: number;
   subjectId: number;
   title: string;
   content: string;
}

interface Exam {
   id?: number;
   subjectId: number;
   title: string;
   date: string;
   duration: number;
   fileId?: number;
}

interface Task {
   id?: number;
   title: string;
   description: string;
   dueDate: string;
   status: string;
}

// database class
/**
 * AppDatabase class extends Dexie to manage the IndexedDB database.
 * It includes tables for files, subjects, notes, exams, and tasks,
 * along with CRUD operations and search functionality.
 * Each method is asynchronous and returns a promise.
 * The database schema is defined in the constructor.
 * This class is designed to be a singleton for consistent database access.
 * Usage example:
 * const db = new AppDatabase();
 * await db.saveSubject({ name: "Math", teacher: "Mr. Smith", fees: 100, exams: [] });
 * const subjects = await db.getAllSubjects();
 * console.log(subjects);
 * @see https://dexie.org/docs/Tutorial/Getting-started
 * @see https://dexie.org/docs/Typescript
 * @see https://dexie.org/docs/API-Reference
 * @see https://dexie.org/docs/Version/Version
 * @see https://dexie.org/docs/Table/Table
 * @see https://dexie.org/docs/Collection/Collection
 * @see https://dexie.org/docs/WhereClause/WhereClause
 * @see https://dexie.org/docs/IndexableType
 * @see https://dexie.org/docs/Promises/Promise
 * @see https://dexie.org/docs/Relationships/Relationships
 */
class AppDatabase extends Dexie {
   files!: Table<FileRecord, number>;
   subjects!: Table<Subject, number>;
   notes!: Table<Note, number>;
   exams!: Table<Exam, number>;
   tasks!: Table<Task, number>;

   constructor() {
      super("db");
      this.version(1).stores({
         files: "++id, name, data",
         subjects: "++id, name, teacher, fees, details",
         notes: "++id, subjectId, title, content",
         exams: "++id, subjectId, title, date, duration, fileId",
         tasks: "++id, title, description, dueDate, status",
      });
   }

   // ------------ CRUD Files ------------
   /**
    * 
    * @param file - a file to be saved
    * @returns the id of the saved file
    * @description saves a PDF file to the database and returns its id
    */
   async savePDF(file: File) {
      const arrayBuffer = await file.arrayBuffer();
      return await this.files.add({
         name: file.name,
         data: arrayBuffer
      });
   }

   /**
    * 
    * @param id - the id of the file to be retrieved
    * @returns a Blob of the PDF file or null if not found
    * @description retrieves a PDF file from the database by its id and returns it as a Blob
    * 
    */
   async getPDF(id: number) {
      const record = await this.files.get(id);
      return record ? new Blob([record.data], { type: "application/pdf" }) : null;
   }

   /**
    * 
    * @returns an array of objects containing id, name, and Blob of all PDF files
    * @description retrieves all PDF files from the database and returns them as an array of objects
    */
   async getAllPDF() {
      const records = await this.files.toArray();
      return records.map(record => ({
         id: record.id,
         name: record.name,
         blob: new Blob([record.data], { type: "application/pdf" })
      }));
   }

   /**
    * 
    * @param id - the id of the file to be updated
    * @param newFile - the new file to replace the old one
    * @returns a promise that resolves when the file is updated
    * @description updates a PDF file in the database by its id with a new file
    */
   async updatePDF(id: number, newFile: File) {
      const arrayBuffer = await newFile.arrayBuffer();
      return await this.files.update(id, {
         name: newFile.name,
         data: arrayBuffer
      });
   }
   /**
    * 
    * @param id - the id of the file to be deleted
    * @returns a promise that resolves when the file is deleted
    * @description deletes a PDF file from the database by its id
    */
   async deletePDF(id: number) {
      return await this.files.delete(id);
   }
   
   // ------------ CRUD Subjects ------------

   /**
    * 
    * @param subject - a subject to be saved
    * @returns the id of the saved subject
    * @description saves a subject to the database and returns its id
    */   
   async saveSubject(subject: Subject) {
      return await this.subjects.add(subject);
   }

   /**
    * 
    * @param id - the id of the subject to be retrieved
    * @returns the subject object or undefined if not found
    * @description retrieves a subject from the database by its id
    */
   async getSubject(id: number) {
      return await this.subjects.get(id);
   }

   /**
    * 
    * @returns an array of all subjects in the database
    * @description retrieves all subjects from the database
    */
   async getAllSubjects() {
      return await this.subjects.toArray();
   }
   
   /**
    * 
    * @param id - the id of the subject to be updated
    * @param updatedSubject - an object containing the updated fields of the subject
    * @returns a promise that resolves when the subject is updated
    * @description updates a subject in the database by its id with the provided fields
    */
   async updateSubject(id: number, updatedSubject: Partial<Subject>) {
      return await this.subjects.update(id, updatedSubject);
   }

   /**
    * 
    * @param id - the id of the subject to be deleted
    * @returns a promise that resolves when the subject is deleted
    * @description deletes a subject from the database by its id
    */
   async deleteSubject(id: number) {
      return await this.subjects.delete(id);
   }

   // ------------ CRUD Notes ------------
   async saveNote(note: Note) {
      return await this.notes.add(note);
   }

   async getNote(id: number) {
      return await this.notes.get(id);
   }

   async getAllNotes() {
      return await this.notes.toArray();
   }

   async updateNote(id: number, updatedNote: Partial<Note>) {
      return await this.notes.update(id, updatedNote);
   }

   async deleteNote(id: number) {
      return await this.notes.delete(id);
   }

   // ------------ CRUD Exams ------------

   async saveExam(exam: Exam) {
      return await this.exams.add(exam);
   }

   async getExam(id: number) {
      return await this.exams.get(id);
   }

   async getAllExams() {
      return await this.exams.toArray();
   }

   async updateExam(id: number, updatedExam: Partial<Exam>) {
      return await this.exams.update(id, updatedExam);
   }

   async deleteExam(id: number) {
      return await this.exams.delete(id);
   }

   // ------------ CRUD Tasks ------------

   async saveTask(task: Task) {
      return await this.tasks.add(task);
   }

   async getTask(id: number) {
      return await this.tasks.get(id);
   }

   async getAllTasks() {
      return await this.tasks.toArray();
   }

   async updateTask(id: number, updatedTask: Partial<Task>) {
      return await this.tasks.update(id, updatedTask);
   }

   async deleteTask(id: number) {
      return await this.tasks.delete(id);
   }

   // ------------ Search Functionality ------------

   async searchAllByName(name: string) {
      const subjects = await this.subjects.where("name").startsWithIgnoreCase(name).toArray();
      const notes = await this.notes.where("title").startsWithIgnoreCase(name).toArray();
      const exams = await this.exams.where("title").startsWithIgnoreCase(name).toArray();
      const tasks = await this.tasks.where("title").startsWithIgnoreCase(name).toArray();
      return { subjects, notes, exams, tasks };
   }

   // ------------ Clear Database ------------

   async clearDatabase() {
      await this.files.clear();
      await this.subjects.clear();
      await this.notes.clear();
      await this.exams.clear();
      await this.tasks.clear();
   }
}

// create a singleton instance
const db = new AppDatabase();
export type {
   Subject,
   Note,
   Exam,
   Task,
   FileRecord
}
export default db;