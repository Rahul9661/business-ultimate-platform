import { Schema, models, model } from "mongoose";
const def = (n: string, s: Schema) => models[n] || model(n, s);
const T = { timestamps: true };
export const User = def("User", new Schema({ name: String, email: { type: String, unique: true }, password: String, role: { type: String, default: "sales" }, active: { type: Boolean, default: true } }, T));
export const Product = def("Product", new Schema({ title: String, slug: { type: String, unique: true }, category: String, description: String, price: String, image: String, status: { type: String, default: "draft" }, featured: Boolean, subcategory: String, gallery: [String], seoTitle: String, seoDescription: String, views: { type: Number, default: 0 } }, T));
export const Lead = def("Lead", new Schema({ name: String, email: String, phone: String, message: String, source: String, productId: String, status: { type: String, default: "new" }, assignedTo: String, followUpAt: Date, notes: [{ text: String, at: Date }] }, T));
export const Event = def("Event", new Schema({ type: String, path: String, label: String, ref: String, device: String, browser: String, vid: String, country: String, at: { type: Date, default: Date.now } }));
export const Setting = def("Setting", new Schema({ key: { type: String, unique: true }, value: Schema.Types.Mixed }));
export const Audit = def("Audit", new Schema({ user: String, action: String, target: String, at: { type: Date, default: Date.now } }));
export const Quote = def("Quote", new Schema({ name: String, email: String, phone: String, details: String, productId: String, amount: Number, status: { type: String, default: "pending" }, assignedTo: String }, T));
export const Booking = def("Booking", new Schema({ name: String, email: String, phone: String, date: String, time: String, details: String, status: { type: String, default: "pending" }, assignedTo: String }, T));
// Generic CMS: blog | portfolio | case | team | testimonial | faq | job | resource | page
export const Content = def("Content", new Schema({ type: String, title: String, slug: String, body: String, seoTitle: String, seoDescription: String, image: String, status: { type: String, default: "draft" } }, T));
export const Notification = def("Notification", new Schema({ type: String, message: String, emailStatus: String, whatsappStatus: String, read: { type: Boolean, default: false } }, T));
export const Application = def("Application", new Schema({ name: String, email: String, phone: String, details: String, status: { type: String, default: "new" } }, T));
export const Subscriber = def("Subscriber", new Schema({ email: { type: String, unique: true } }, T));
export const Review = def("Review", new Schema({ name: String, rating: Number, text: String, status: { type: String, default: "pending" } }, T));
export const RateLimit = def("RateLimit", new Schema({ key: { type: String, index: true }, at: { type: Date, default: Date.now, expires: 3600 } }));
