import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Section, Eyebrow } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SignaturePad } from "@/components/ui/SignaturePad";
import { NIGERIAN_STATES, getLgasForState } from "@/lib/nigeria-data";
import { 
  Building2, 
  User, 
  FileUp, 
  Eye, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  Check, 
  Edit3, 
  Download,
  AlertCircle
} from "lucide-react";

// Suffix validation
const SUFFIXES = ["Concepts", "Enterprises", "Beauty", "Fashion", "Ventures", "Services", "Hub", "Biz"];

const formSchema = z.object({
  // Step 1: Business Info
  businessName: z.string().min(3, "Business Name must be at least 3 characters").refine(
    (val) => SUFFIXES.some(suffix => val.trim().toLowerCase().endsWith(suffix.toLowerCase())),
    { message: `Business Name must end with: ${SUFFIXES.join(", ")}` }
  ),
  natureOfBusiness: z.string().min(5, "Please state the nature of business"),
  businessEmail: z.string().email("Invalid business email address"),
  businessState: z.string().min(1, "Please select a state"),
  businessCity: z.string().min(2, "Please state the city"),
  businessStreetNumber: z.string().min(1, "Street number is required"),
  businessAddress: z.string().min(3, "Street address is required"),
  businessCommencementDate: z.string().min(1, "Commencement date is required"),

  // Step 2: Proprietor Info
  lastName: z.string().min(2, "Last name is required"),
  firstName: z.string().min(2, "First name is required"),
  otherName: z.string().optional(),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().min(10, "Invalid phone number"),
  gender: z.enum(["Male", "Female"]),
  dob: z.string().min(1, "Date of birth is required"),
  proprietorServiceAddress: z.string().min(5, "Service address is required"),
  proprietorState: z.string().min(1, "Please select state"),
  proprietorLga: z.string().min(1, "Please select Local Government Area (LGA)"),
  proprietorCity: z.string().min(2, "City is required"),

  // Step 3: Files (stored as base64 strings or URLs)
  ninSlip: z.string().min(1, "NIN Slip is required"),
  passportPhoto: z.string().min(1, "Passport photograph is required"),
  signature: z.string().min(1, "Proprietor signature is required"),
});

type FormData = z.infer<typeof formSchema>;

export const Route = createFileRoute("/business-registration")({
  head: () => ({
    meta: [
      { title: "Business Name Registration Form — RBC Partners" },
      { name: "description", content: "Complete the Business Name Registration details to submit your business name registration form." }
    ]
  }),
  component: BusinessRegistration,
});

const STEPS = [
  { id: 1, name: "Business", icon: Building2 },
  { id: 2, name: "Proprietor", icon: User },
  { id: 3, name: "Documents", icon: FileUp },
  { id: 4, name: "Preview", icon: Eye },
  { id: 5, name: "Success", icon: CheckCircle2 }
];

function BusinessRegistration() {
  const [step, setStep] = useState(1);
  const [refId, setRefId] = useState("");
  const [fileNames, setFileNames] = useState<Record<string, string>>({
    ninSlip: "",
    passportPhoto: ""
  });

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    trigger,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessName: "",
      natureOfBusiness: "",
      businessEmail: "",
      businessState: "",
      businessCity: "",
      businessStreetNumber: "",
      businessAddress: "",
      businessCommencementDate: "",
      lastName: "",
      firstName: "",
      otherName: "",
      email: "",
      phoneNumber: "",
      gender: "Male",
      dob: "",
      proprietorServiceAddress: "",
      proprietorState: "",
      proprietorLga: "",
      proprietorCity: "",
      ninSlip: "",
      passportPhoto: "",
      signature: ""
    }
  });

  const formData = watch();
  const selectedProprietorState = watch("proprietorState");
  const lgas = getLgasForState(selectedProprietorState);

  // Validate only the fields in the current step before moving forward
  const nextStep = async () => {
    let fieldsToValidate: (keyof FormData)[] = [];
    
    if (step === 1) {
      fieldsToValidate = [
        "businessName",
        "natureOfBusiness",
        "businessEmail",
        "businessState",
        "businessCity",
        "businessStreetNumber",
        "businessAddress",
        "businessCommencementDate"
      ];
    } else if (step === 2) {
      fieldsToValidate = [
        "lastName",
        "firstName",
        "email",
        "phoneNumber",
        "gender",
        "dob",
        "proprietorServiceAddress",
        "proprietorState",
        "proprietorLga",
        "proprietorCity"
      ];
    } else if (step === 3) {
      fieldsToValidate = [
        "ninSlip",
        "passportPhoto",
        "signature"
      ];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmitForm = (data: FormData) => {
    // Mock submit
    const rand = Math.floor(100000 + Math.random() * 900000);
    setRefId(`RBC-BN-${rand}`);
    setStep(5);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFileUpload = (field: "ninSlip" | "passportPhoto", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileNames(prev => ({ ...prev, [field]: file.name }));
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setValue(field, event.target.result as string, { shouldValidate: true });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-ivory min-h-screen pt-24 pb-20">
      <div className="mx-auto max-w-4xl px-6">
        
        {/* Stepper Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative">
            {/* Background progress bar line */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-border z-0" />
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-gold z-0 transition-all duration-300"
              style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
            />

            {STEPS.map((s) => {
              const Icon = s.icon;
              const isCompleted = step > s.id;
              const isActive = step === s.id;

              return (
                <div key={s.id} className="relative z-10 flex flex-col items-center">
                  <button
                    type="button"
                    disabled={s.id > step && step !== 5}
                    onClick={() => {
                      if (s.id < step) setStep(s.id);
                    }}
                    className={`h-10 w-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      isCompleted
                        ? "bg-gold border-gold text-primary-foreground"
                        : isActive
                        ? "bg-navy border-navy text-primary-foreground scale-110 shadow-md"
                        : "bg-card border-border text-muted-foreground"
                    }`}
                  >
                    {isCompleted ? <Check size={16} /> : <Icon size={16} />}
                  </button>
                  <span className={`text-[10px] uppercase tracking-wider font-semibold mt-2.5 ${
                    isActive ? "text-navy" : "text-muted-foreground"
                  }`}>
                    {s.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Container */}
        <Card className="border border-border bg-card shadow-sm rounded-sm">
          <CardContent className="p-8 md:p-10">
            <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-8">
              
              <AnimatePresence mode="wait">
                {/* STEP 1: BUSINESS INFO */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-2xl text-navy">Company Information</h2>
                      <p className="text-xs text-muted-foreground mt-1">Please enter your proposed business details.</p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <div className="md:col-span-2">
                        <div className="flex justify-between items-baseline">
                          <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                            1. Proposed Business Name
                          </label>
                          <span className="text-[10px] text-muted-foreground uppercase font-medium">Must end with Concepts, Enterprises, etc.</span>
                        </div>
                        <input
                          type="text"
                          placeholder="e.g. Sapphire Ventures"
                          {...register("businessName")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.businessName ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.businessName ? (
                          <p className="text-destructive text-xs mt-1 flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.businessName.message}
                          </p>
                        ) : (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {SUFFIXES.map(suffix => (
                              <button
                                key={suffix}
                                type="button"
                                onClick={() => {
                                  // Auto append suffix
                                  const name = watch("businessName");
                                  const trimmed = name.trim();
                                  if (trimmed) {
                                    // Remove existing suffix if any
                                    const base = trimmed.replace(new RegExp(`\\s+(${SUFFIXES.join("|")})$`, "i"), "");
                                    setValue("businessName", `${base} ${suffix}`, { shouldValidate: true });
                                  } else {
                                    setValue("businessName", `${suffix}`, { shouldValidate: true });
                                  }
                                }}
                                className="text-[10px] bg-stone px-2 py-0.5 rounded-sm hover:bg-gold/20 text-navy/80 hover:text-navy transition-colors font-medium border border-border/45"
                              >
                                + {suffix}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          2. Nature of Business
                        </label>
                        <textarea
                          rows={3}
                          placeholder="What services or trade will this business perform?"
                          {...register("natureOfBusiness")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.natureOfBusiness ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.natureOfBusiness && (
                          <p className="text-destructive text-xs mt-1">{errors.natureOfBusiness.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          3. Business Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="business@example.com"
                          {...register("businessEmail")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.businessEmail ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.businessEmail && (
                          <p className="text-destructive text-xs mt-1">{errors.businessEmail.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          4. Business State of Residence
                        </label>
                        <select
                          {...register("businessState")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.businessState ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        >
                          <option value="">Select State</option>
                          {NIGERIAN_STATES.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        {errors.businessState && (
                          <p className="text-destructive text-xs mt-1">{errors.businessState.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          5. Business City
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Ikeja"
                          {...register("businessCity")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.businessCity ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.businessCity && (
                          <p className="text-destructive text-xs mt-1">{errors.businessCity.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          6. Business Street Number
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 14B"
                          {...register("businessStreetNumber")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.businessStreetNumber ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.businessStreetNumber && (
                          <p className="text-destructive text-xs mt-1">{errors.businessStreetNumber.message}</p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          7. Business Address (Street Name)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Adeniyi Jones Avenue"
                          {...register("businessAddress")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.businessAddress ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.businessAddress && (
                          <p className="text-destructive text-xs mt-1">{errors.businessAddress.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          8. Business Commencement Date
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            {...register("businessCommencementDate")}
                            className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                              errors.businessCommencementDate ? "border-destructive focus:border-destructive" : "border-border"
                            }`}
                          />
                        </div>
                        {errors.businessCommencementDate && (
                          <p className="text-destructive text-xs mt-1">{errors.businessCommencementDate.message}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: PROPRIETOR INFO */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-2xl text-navy">Proprietor Information</h2>
                      <p className="text-xs text-muted-foreground mt-1">Please enter the personal details of the business owner.</p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          1. Last Name
                        </label>
                        <input
                          type="text"
                          placeholder="Surname"
                          {...register("lastName")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.lastName ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.lastName && (
                          <p className="text-destructive text-xs mt-1">{errors.lastName.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          2. First Name
                        </label>
                        <input
                          type="text"
                          placeholder="Given name"
                          {...register("firstName")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.firstName ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.firstName && (
                          <p className="text-destructive text-xs mt-1">{errors.firstName.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          3. Other Name
                        </label>
                        <input
                          type="text"
                          placeholder="Middle name"
                          {...register("otherName")}
                          className="mt-2 w-full border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          4. Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="owner@example.com"
                          {...register("email")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.email ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.email && (
                          <p className="text-destructive text-xs mt-1">{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          5. Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. +2348030000000"
                          {...register("phoneNumber")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.phoneNumber ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.phoneNumber && (
                          <p className="text-destructive text-xs mt-1">{errors.phoneNumber.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          6. Gender
                        </label>
                        <select
                          {...register("gender")}
                          className="mt-2 w-full border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          7. Date of Birth
                        </label>
                        <input
                          type="date"
                          {...register("dob")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.dob ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.dob && (
                          <p className="text-destructive text-xs mt-1">{errors.dob.message}</p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          8. Proprietor Service Address
                        </label>
                        <input
                          type="text"
                          placeholder="Street Number, Street Name"
                          {...register("proprietorServiceAddress")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.proprietorServiceAddress ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.proprietorServiceAddress && (
                          <p className="text-destructive text-xs mt-1">{errors.proprietorServiceAddress.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          9. Proprietor State
                        </label>
                        <select
                          {...register("proprietorState")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.proprietorState ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        >
                          <option value="">Select State</option>
                          {NIGERIAN_STATES.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        {errors.proprietorState && (
                          <p className="text-destructive text-xs mt-1">{errors.proprietorState.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          10. Proprietor LGA
                        </label>
                        <select
                          disabled={!selectedProprietorState}
                          {...register("proprietorLga")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.proprietorLga ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        >
                          <option value="">Select LGA</option>
                          {lgas.map(lga => (
                            <option key={lga} value={lga}>{lga}</option>
                          ))}
                        </select>
                        {errors.proprietorLga && (
                          <p className="text-destructive text-xs mt-1">{errors.proprietorLga.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
                          11. Proprietor City
                        </label>
                        <input
                          type="text"
                          placeholder="City"
                          {...register("proprietorCity")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none transition-colors focus:border-gold ${
                            errors.proprietorCity ? "border-destructive focus:border-destructive" : "border-border"
                          }`}
                        />
                        {errors.proprietorCity && (
                          <p className="text-destructive text-xs mt-1">{errors.proprietorCity.message}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: DOCUMENT UPLOADS */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-2xl text-navy">Proprietor Documents</h2>
                      <p className="text-xs text-muted-foreground mt-1">Provide identification and authorization papers.</p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      
                      {/* NIN Slip */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70 block">
                          1. Means of Identification (NIN Slip)
                        </label>
                        <div className="flex flex-col items-center justify-center border border-dashed border-border/80 bg-ivory rounded-sm p-6 text-center">
                          <FileUp className="mx-auto h-8 w-8 text-muted-foreground/60 mb-2" />
                          <label className="cursor-pointer">
                            <span className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-primary-foreground hover:bg-navy-deep transition-colors">
                              Select File
                            </span>
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              onChange={(e) => handleFileUpload("ninSlip", e)}
                              className="hidden"
                            />
                          </label>
                          <p className="mt-2 text-[10px] text-muted-foreground">PDF or Image up to 5MB</p>
                        </div>
                        {fileNames.ninSlip && (
                          <div className="bg-stone/50 p-2.5 rounded-sm flex items-center justify-between text-xs font-medium text-navy">
                            <span className="truncate">{fileNames.ninSlip}</span>
                            <span className="text-[10px] text-emerald-600 uppercase font-semibold">Loaded</span>
                          </div>
                        )}
                        {errors.ninSlip && (
                          <p className="text-destructive text-xs mt-1">{errors.ninSlip.message}</p>
                        )}
                      </div>

                      {/* Passport */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70 block">
                          2. Passport Photograph
                        </label>
                        <div className="flex flex-col items-center justify-center border border-dashed border-border/80 bg-ivory rounded-sm p-6 text-center">
                          <FileUp className="mx-auto h-8 w-8 text-muted-foreground/60 mb-2" />
                          <label className="cursor-pointer">
                            <span className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-primary-foreground hover:bg-navy-deep transition-colors">
                              Select Image
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload("passportPhoto", e)}
                              className="hidden"
                            />
                          </label>
                          <p className="mt-2 text-[10px] text-muted-foreground">JPG or PNG passport layout</p>
                        </div>
                        {fileNames.passportPhoto && (
                          <div className="bg-stone/50 p-2.5 rounded-sm flex items-center justify-between text-xs font-medium text-navy">
                            <span className="truncate">{fileNames.passportPhoto}</span>
                            <span className="text-[10px] text-emerald-600 uppercase font-semibold">Loaded</span>
                          </div>
                        )}
                        {errors.passportPhoto && (
                          <p className="text-destructive text-xs mt-1">{errors.passportPhoto.message}</p>
                        )}
                      </div>

                      {/* Signature Pad */}
                      <div className="md:col-span-2 space-y-2">
                        <Controller
                          name="signature"
                          control={control}
                          render={({ field }) => (
                            <SignaturePad
                              value={field.value}
                              onChange={(val) => setValue("signature", val, { shouldValidate: true })}
                              label="3. Proprietor Signature"
                            />
                          )}
                        />
                        {errors.signature && (
                          <p className="text-destructive text-xs mt-1">{errors.signature.message}</p>
                        )}
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* STEP 4: PREVIEW SUBMISSION */}
                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="font-display text-2xl text-navy">Review & Preview Submission</h2>
                        <p className="text-xs text-muted-foreground mt-1">Review your details before compiling the submission files.</p>
                      </div>
                      <span className="text-xs font-semibold uppercase bg-gold/20 text-navy px-3 py-1 rounded-sm border border-gold/30">
                        Draft Compiled
                      </span>
                    </div>

                    <div className="space-y-6">
                      
                      {/* Section 1: Business Details */}
                      <div className="border border-border p-5 bg-stone/20 rounded-sm relative">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="absolute right-4 top-4 text-xs font-semibold uppercase tracking-wider text-gold hover:text-navy flex items-center gap-1"
                        >
                          <Edit3 size={12} /> Edit
                        </button>
                        <h3 className="font-display text-lg text-navy border-b border-border/60 pb-2 mb-4">
                          Company Information
                        </h3>
                        <dl className="grid gap-y-3 gap-x-6 text-sm sm:grid-cols-2">
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Business Name</dt>
                            <dd className="mt-1 font-medium text-navy">{formData.businessName}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Nature of Business</dt>
                            <dd className="mt-1 text-navy">{formData.natureOfBusiness}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Email Address</dt>
                            <dd className="mt-1 text-navy">{formData.businessEmail}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Commencement Date</dt>
                            <dd className="mt-1 text-navy">{formData.businessCommencementDate}</dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Business address</dt>
                            <dd className="mt-1 text-navy">
                              No. {formData.businessStreetNumber}, {formData.businessAddress}, {formData.businessCity}, {formData.businessState} State
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {/* Section 2: Proprietor Details */}
                      <div className="border border-border p-5 bg-stone/20 rounded-sm relative">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="absolute right-4 top-4 text-xs font-semibold uppercase tracking-wider text-gold hover:text-navy flex items-center gap-1"
                        >
                          <Edit3 size={12} /> Edit
                        </button>
                        <h3 className="font-display text-lg text-navy border-b border-border/60 pb-2 mb-4">
                          Proprietor Details
                        </h3>
                        <dl className="grid gap-y-3 gap-x-6 text-sm sm:grid-cols-3">
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Full Name</dt>
                            <dd className="mt-1 font-medium text-navy">
                              {formData.lastName}, {formData.firstName} {formData.otherName}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Email</dt>
                            <dd className="mt-1 text-navy">{formData.email}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Phone</dt>
                            <dd className="mt-1 text-navy">{formData.phoneNumber}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Gender</dt>
                            <dd className="mt-1 text-navy">{formData.gender}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Date of Birth</dt>
                            <dd className="mt-1 text-navy">{formData.dob}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">City</dt>
                            <dd className="mt-1 text-navy">{formData.proprietorCity}</dd>
                          </div>
                          <div className="sm:col-span-3">
                            <dt className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Service Address</dt>
                            <dd className="mt-1 text-navy">
                              {formData.proprietorServiceAddress}, {formData.proprietorLga}, {formData.proprietorState} State
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {/* Section 3: Files & Signatures */}
                      <div className="border border-border p-5 bg-stone/20 rounded-sm relative">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="absolute right-4 top-4 text-xs font-semibold uppercase tracking-wider text-gold hover:text-navy flex items-center gap-1"
                        >
                          <Edit3 size={12} /> Edit
                        </button>
                        <h3 className="font-display text-lg text-navy border-b border-border/60 pb-2 mb-4">
                          Uploaded Attachments & Signatures
                        </h3>
                        <div className="grid gap-6 sm:grid-cols-3">
                          <div className="bg-card p-3 border border-border text-center rounded-sm">
                            <p className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">NIN Slip</p>
                            <p className="mt-1 text-xs truncate max-w-full font-medium text-navy">{fileNames.ninSlip || "nin_slip.png"}</p>
                          </div>
                          <div className="bg-card p-3 border border-border text-center rounded-sm">
                            <p className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">Passport Photograph</p>
                            <p className="mt-1 text-xs truncate max-w-full font-medium text-navy">{fileNames.passportPhoto || "passport.png"}</p>
                          </div>
                          <div className="bg-card p-3 border border-border text-center rounded-sm">
                            <p className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wider">Proprietor Signature</p>
                            <div className="mt-2 h-10 flex items-center justify-center bg-ivory border border-dashed border-border/60 rounded-sm overflow-hidden">
                              {formData.signature ? (
                                <img src={formData.signature} alt="Signature Preview" className="h-8 object-contain" />
                              ) : (
                                <span className="text-[9px] text-muted-foreground">Not drawn</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* STEP 5: SUCCESS STATE */}
                {step === 5 && (
                  <motion.div
                    key="step-5"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-2">
                      <Check size={36} className="stroke-[3]" />
                    </div>
                    
                    <div className="space-y-2">
                      <h2 className="font-display text-3xl text-navy">Filing Data Submitted Successfully</h2>
                      <p className="text-sm text-muted-foreground max-w-md mx-auto">
                        Your CAC Business Name registration details have been securely logged. A corporate advisor is verifying your document formats.
                      </p>
                    </div>

                    <div className="bg-stone/30 border border-border max-w-md mx-auto p-5 rounded-sm space-y-3">
                      <div>
                        <span className="text-[10px] font-semibold uppercase text-muted-foreground tracking-widest">
                          Application Reference ID
                        </span>
                        <div className="text-xl font-mono font-bold text-navy mt-1 tracking-wider">
                          {refId}
                        </div>
                      </div>
                      <div className="border-t border-border/80 pt-3 flex justify-between text-xs text-muted-foreground">
                        <span>Submitted: {new Date().toLocaleDateString()}</span>
                        <span>Filing Desk: CAC Business Names</span>
                      </div>
                    </div>

                    <div className="flex justify-center gap-3 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => window.print()}
                        className="rounded-sm border-navy/20 text-navy hover:border-gold flex items-center gap-2"
                      >
                        <Download size={14} /> Print Receipt
                      </Button>
                      <Link to="/registrations">
                        <Button className="rounded-sm bg-navy hover:bg-navy-deep text-primary-foreground font-medium">
                          Return to Portal Dashboard
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Navigation Controls */}
              {step < 5 && (
                <div className="flex justify-between border-t border-border pt-6 mt-8">
                  {step > 1 ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      className="rounded-sm text-navy border-navy/20 hover:border-gold flex items-center gap-2"
                    >
                      <ArrowLeft size={16} /> Back
                    </Button>
                  ) : (
                    <Link to="/registrations">
                      <Button
                        type="button"
                        variant="outline"
                        className="rounded-sm text-navy border-navy/20 hover:border-gold"
                      >
                        Cancel
                      </Button>
                    </Link>
                  )}

                  {step < 4 ? (
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="rounded-sm bg-navy hover:bg-navy-deep text-primary-foreground font-medium flex items-center gap-2"
                    >
                      Next Step <ArrowRight size={16} />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      className="rounded-sm bg-navy hover:bg-navy-deep text-primary-foreground font-medium flex items-center gap-2"
                    >
                      Submit Registration <CheckCircle2 size={16} />
                    </Button>
                  )}
                </div>
              )}

            </form>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
