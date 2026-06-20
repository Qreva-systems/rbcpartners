import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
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
  Users, 
  Award, 
  Scale, 
  FileUp, 
  Eye, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight, 
  Plus, 
  Trash2, 
  Check, 
  Edit3, 
  Download,
  AlertCircle
} from "lucide-react";

// Add validation schema
const addressSchema = z.object({
  country: z.string().min(1, "Country is required"),
  state: z.string().min(1, "State is required"),
  lga: z.string().min(1, "LGA is required"),
  postalCode: z.string().optional(),
  city: z.string().min(1, "City/Town is required"),
  houseNumber: z.string().min(1, "House number is required"),
  streetName: z.string().min(1, "Street name is required"),
});

const personalDetailsSchema = z.object({
  lastName: z.string().min(2, "Last name is required"),
  firstName: z.string().min(2, "First name is required"),
  otherName: z.string().optional(),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["Male", "Female"]),
  nationality: z.string().min(2, "Nationality is required"),
  occupation: z.string().min(2, "Occupation is required"),
  phoneNumber: z.string().min(10, "Phone number is required"),
  email: z.string().email("Invalid email address"),
});

const directorSchema = z.object({
  personal: personalDetailsSchema,
  address: addressSchema,
  residentialAddress: addressSchema,
  idNumber: z.string().min(1, "ID Document number is required"),
});

const shareholderSchema = z.object({
  type: z.enum(["Individual", "Corporate"]),
  personal: personalDetailsSchema,
  address: addressSchema,
  residentialAddress: addressSchema,
  idNumber: z.string().min(1, "ID Document number is required"),
  shareNum: z.number().min(1, "Share count must be at least 1"),
});

const pscSchema = z.object({
  personal: personalDetailsSchema,
  address: addressSchema,
  residentialAddress: addressSchema,
  idNumber: z.string().min(1, "ID Document number is required"),
});

const formSchema = z.object({
  // Step 1: Company Profile
  companyName: z.string().min(3, "Company Name must be at least 3 characters"),
  principalActivity: z.string().min(5, "Principal activity is required"),
  specificActivity: z.string().min(5, "Specific activity is required"),
  email: z.string().email("Invalid email address"),
  activityDescription: z.string().min(10, "Description must be at least 10 characters"),
  
  registeredAddress: addressSchema,
  sameAsRegistered: z.boolean(),
  headOfficeAddress: addressSchema,

  // Step 2: Witness & Secretary
  witness: z.object({
    personal: personalDetailsSchema,
    address: addressSchema,
  }),
  secretaryType: z.enum(["Individual", "Corporate"]),
  secretary: z.object({
    personal: personalDetailsSchema,
    address: addressSchema,
    residentialAddress: addressSchema,
    idNumber: z.string().min(1, "National ID Number is required"),
  }),

  // Step 3: Directors
  directors: z.array(directorSchema).min(1, "At least one director is required"),

  // Step 4: Share Capital & Shareholders
  totalIssuedShareCapital: z.number().min(10000, "Share capital must be at least 10,000"),
  shareholders: z.array(shareholderSchema).min(1, "At least one shareholder is required"),

  // Step 5: PSC Details
  hasPsc: z.boolean(),
  pscs: z.array(pscSchema),

  // Step 6: File attachments & Signatures (base64 URLs)
  idAttachments: z.record(z.string().min(1, "ID attachment is required")),
  signatures: z.record(z.string().min(1, "Signature is required")),
});

type FormData = z.infer<typeof formSchema>;

export const Route = createFileRoute("/company-registration")({
  head: () => ({
    meta: [
      { title: "Company & Association Registration Form — RBC Partners" },
      { name: "description", content: "Complete the Company Registration details to submit your company incorporation forms." }
    ]
  }),
  component: CompanyRegistration,
});

const STEPS = [
  { id: 1, name: "Company", icon: Building2 },
  { id: 2, name: "Officers", icon: Users },
  { id: 3, name: "Directors", icon: Users },
  { id: 4, name: "Shares", icon: Award },
  { id: 5, name: "PSC", icon: Scale },
  { id: 6, name: "Documents", icon: FileUp },
  { id: 7, name: "Preview", icon: Eye },
  { id: 8, name: "Success", icon: CheckCircle2 }
];

const DEFAULT_ADDRESS = {
  country: "Nigeria",
  state: "",
  lga: "",
  postalCode: "",
  city: "",
  houseNumber: "",
  streetName: "",
};

const DEFAULT_PERSONAL = {
  lastName: "",
  firstName: "",
  otherName: "",
  dob: "",
  gender: "Male" as const,
  nationality: "Nigerian",
  occupation: "",
  phoneNumber: "",
  email: "",
};

function CompanyRegistration() {
  const [step, setStep] = useState(1);
  const [refId, setRefId] = useState("");
  const [fileNames, setFileNames] = useState<Record<string, string>>({});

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
      companyName: "",
      principalActivity: "",
      specificActivity: "",
      email: "",
      activityDescription: "",
      registeredAddress: { ...DEFAULT_ADDRESS },
      sameAsRegistered: false,
      headOfficeAddress: { ...DEFAULT_ADDRESS },
      
      // Prefilled default Witness: Catherine Egbodo
      witness: {
        personal: {
          ...DEFAULT_PERSONAL,
          lastName: "Egbodo",
          firstName: "Catherine",
          gender: "Female",
          occupation: "Legal Practitioner",
          phoneNumber: "+2348099882233",
          email: "c.egbodo@example.com",
          dob: "1988-10-14",
        },
        address: {
          ...DEFAULT_ADDRESS,
          state: "Lagos",
          lga: "Ikeja",
          city: "Ikeja",
          houseNumber: "5B",
          streetName: "Adetokunbo Ademola Street",
        }
      },
      secretaryType: "Individual",
      secretary: {
        personal: { ...DEFAULT_PERSONAL },
        address: { ...DEFAULT_ADDRESS },
        residentialAddress: { ...DEFAULT_ADDRESS },
        idNumber: "",
      },
      directors: [
        {
          personal: { ...DEFAULT_PERSONAL },
          address: { ...DEFAULT_ADDRESS },
          residentialAddress: { ...DEFAULT_ADDRESS },
          idNumber: "",
        }
      ],
      totalIssuedShareCapital: 1000000,
      shareholders: [
        {
          type: "Individual",
          personal: { ...DEFAULT_PERSONAL },
          address: { ...DEFAULT_ADDRESS },
          residentialAddress: { ...DEFAULT_ADDRESS },
          idNumber: "",
          shareNum: 1000000,
        }
      ],
      hasPsc: false,
      pscs: [],
      idAttachments: {},
      signatures: {},
    }
  });

  const { fields: directorFields, append: appendDirector, remove: removeDirector } = useFieldArray({
    control,
    name: "directors"
  });

  const { fields: shareholderFields, append: appendShareholder, remove: removeShareholder } = useFieldArray({
    control,
    name: "shareholders"
  });

  const { fields: pscFields, append: appendPsc, remove: removePsc } = useFieldArray({
    control,
    name: "pscs"
  });

  const formData = watch();

  // Watch sameAsRegistered address mapping
  const sameAsRegistered = watch("sameAsRegistered");
  const registeredAddress = watch("registeredAddress");

  const handleSameAsRegisteredToggle = (checked: boolean) => {
    setValue("sameAsRegistered", checked);
    if (checked) {
      setValue("headOfficeAddress", { ...registeredAddress });
    }
  };

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    if (step === 1) {
      fieldsToValidate = [
        "companyName", "principalActivity", "specificActivity", "email", "activityDescription",
        "registeredAddress"
      ];
      if (!sameAsRegistered) {
        fieldsToValidate.push("headOfficeAddress");
      }
    } else if (step === 2) {
      fieldsToValidate = ["witness", "secretary"];
    } else if (step === 3) {
      fieldsToValidate = ["directors"];
    } else if (step === 4) {
      fieldsToValidate = ["totalIssuedShareCapital", "shareholders"];
    } else if (step === 5) {
      fieldsToValidate = ["pscs"];
    } else if (step === 6) {
      // Validate that signatures and ID uploads exist
      // Since signatures are dynamic, check them individually
      fieldsToValidate = ["signatures", "idAttachments"];
    }

    // Since step 6 has dynamic files, let's auto-verify
    if (step === 6) {
      // Make sure each director, shareholder, secretary, witness has a signature drawn
      const sigs = formData.signatures || {};
      const errorsList: string[] = [];
      
      // Let's enforce Witness signature
      if (!sigs["witness"]) errorsList.push("Witness signature is required");
      // Secretary
      if (!sigs["secretary"]) errorsList.push("Secretary signature is required");
      // Directors
      formData.directors.forEach((_, idx) => {
        if (!sigs[`director_${idx}`]) errorsList.push(`Director ${idx + 1} signature is required`);
      });
      // Shareholders
      formData.shareholders.forEach((_, idx) => {
        if (!sigs[`shareholder_${idx}`]) errorsList.push(`Shareholder ${idx + 1} signature is required`);
      });

      if (errorsList.length > 0) {
        alert(errorsList.join("\n"));
        return;
      }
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
    const rand = Math.floor(100000 + Math.random() * 900000);
    setRefId(`RBC-CO-${rand}`);
    setStep(8);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFileUpload = (fieldName: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileNames(prev => ({ ...prev, [fieldName]: file.name }));
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setValue(`idAttachments.${fieldName}` as any, event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-ivory min-h-screen pt-24 pb-20">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Stepper Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative">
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
                    disabled={s.id > step && step !== 8}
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
                  <span className={`text-[9px] uppercase tracking-wider font-semibold mt-2.5 ${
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
                
                {/* STEP 1: COMPANY PROFILE & ADDRESSES */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-2xl text-navy">Company Information</h2>
                      <p className="text-xs text-muted-foreground mt-1">Please enter details for your proposed Company / Association.</p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <div className="md:col-span-2">
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">Company Name</label>
                        <input
                          type="text"
                          placeholder="Proposed Company Name (must end with LTD / GTE)"
                          {...register("companyName")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold ${
                            errors.companyName ? "border-destructive" : "border-border"
                          }`}
                        />
                        {errors.companyName && <p className="text-destructive text-xs mt-1">{errors.companyName.message}</p>}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">Principal Activity</label>
                        <input
                          type="text"
                          placeholder="e.g. Commerce, Information Technology"
                          {...register("principalActivity")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold ${
                            errors.principalActivity ? "border-destructive" : "border-border"
                          }`}
                        />
                        {errors.principalActivity && <p className="text-destructive text-xs mt-1">{errors.principalActivity.message}</p>}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">Specific Activity</label>
                        <input
                          type="text"
                          placeholder="e.g. Software Development & Consultancy"
                          {...register("specificActivity")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold ${
                            errors.specificActivity ? "border-destructive" : "border-border"
                          }`}
                        />
                        {errors.specificActivity && <p className="text-destructive text-xs mt-1">{errors.specificActivity.message}</p>}
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">Company Email Address</label>
                        <input
                          type="email"
                          placeholder="contact@company.com"
                          {...register("email")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold ${
                            errors.email ? "border-destructive" : "border-border"
                          }`}
                        />
                        {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">Description of Activity (Main Business Object)</label>
                        <textarea
                          rows={4}
                          placeholder="Provide a detailed description of the objects/business objects the association intends to execute."
                          {...register("activityDescription")}
                          className={`mt-2 w-full border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold ${
                            errors.activityDescription ? "border-destructive" : "border-border"
                          }`}
                        />
                        {errors.activityDescription && <p className="text-destructive text-xs mt-1">{errors.activityDescription.message}</p>}
                      </div>

                      {/* Registered Address */}
                      <div className="md:col-span-2 border-t border-border/60 pt-6 mt-2">
                        <h3 className="font-display text-lg text-navy mb-4">Registered Company Address</h3>
                        <div className="grid gap-5 md:grid-cols-3">
                          <AddressFields prefix="registeredAddress" register={register} errors={errors} watch={watch} />
                        </div>
                      </div>

                      {/* Head Office Address */}
                      <div className="md:col-span-2 border-t border-border/60 pt-6 mt-2">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-display text-lg text-navy">Head Office Address</h3>
                          <label className="flex items-center gap-2 text-xs font-medium text-navy/80 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={sameAsRegistered}
                              onChange={(e) => handleSameAsRegisteredToggle(e.target.checked)}
                              className="rounded-sm border-border text-navy focus:ring-gold"
                            />
                            Same as Registered Address
                          </label>
                        </div>
                        
                        {!sameAsRegistered && (
                          <div className="grid gap-5 md:grid-cols-3">
                            <AddressFields prefix="headOfficeAddress" register={register} errors={errors} watch={watch} />
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: WITNESS & SECRETARY */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-2xl text-navy">Witness & Secretary Details</h2>
                      <p className="text-xs text-muted-foreground mt-1">Specify registration witness and corporate secretary details.</p>
                    </div>

                    {/* Witness Details */}
                    <div className="border border-border p-5 rounded-sm bg-stone/10">
                      <h3 className="font-display text-lg text-navy border-b border-border pb-2 mb-4">Witness Information</h3>
                      <div className="grid gap-5 md:grid-cols-3">
                        <PersonalFields prefix="witness.personal" register={register} errors={errors} />
                      </div>
                      <div className="grid gap-5 md:grid-cols-3 border-t border-border/40 pt-4 mt-4">
                        <AddressFields prefix="witness.address" register={register} errors={errors} watch={watch} />
                      </div>
                    </div>

                    {/* Secretary Details */}
                    <div className="border border-border p-5 rounded-sm bg-stone/10">
                      <div className="flex justify-between items-center border-b border-border pb-2 mb-4">
                        <h3 className="font-display text-lg text-navy">Secretary Information</h3>
                        <select
                          {...register("secretaryType")}
                          className="border border-border bg-ivory text-xs px-2.5 py-1 focus:border-gold outline-none"
                        >
                          <option value="Individual">Individual Secretary</option>
                          <option value="Corporate">Corporate Secretary</option>
                        </select>
                      </div>

                      <div className="grid gap-5 md:grid-cols-3">
                        <PersonalFields prefix="secretary.personal" register={register} errors={errors} />
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">National ID Card Number</label>
                          <input
                            type="text"
                            placeholder="NIN / National ID"
                            {...register("secretary.idNumber")}
                            className="mt-2 w-full border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold"
                          />
                        </div>
                      </div>

                      <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mt-6 mb-3">Service Address</h4>
                      <div className="grid gap-5 md:grid-cols-3">
                        <AddressFields prefix="secretary.address" register={register} errors={errors} watch={watch} />
                      </div>

                      <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mt-6 mb-3">Residential Address</h4>
                      <div className="grid gap-5 md:grid-cols-3">
                        <AddressFields prefix="secretary.residentialAddress" register={register} errors={errors} watch={watch} />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: DIRECTORS */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="font-display text-2xl text-navy">Board of Directors</h2>
                        <p className="text-xs text-muted-foreground mt-1">Submit the information for all Company Directors.</p>
                      </div>
                      <Button
                        type="button"
                        onClick={() => appendDirector({
                          personal: { ...DEFAULT_PERSONAL },
                          address: { ...DEFAULT_ADDRESS },
                          residentialAddress: { ...DEFAULT_ADDRESS },
                          idNumber: ""
                        })}
                        className="bg-navy text-primary-foreground text-xs h-9 rounded-sm flex items-center gap-1 hover:bg-navy-deep"
                      >
                        <Plus size={14} /> Add Director
                      </Button>
                    </div>

                    <div className="space-y-8">
                      {directorFields.map((field, index) => (
                        <div key={field.id} className="border border-border p-6 rounded-sm bg-stone/10 relative">
                          {directorFields.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeDirector(index)}
                              className="absolute right-4 top-4 text-xs font-semibold uppercase tracking-wider text-destructive hover:underline flex items-center gap-1"
                            >
                              <Trash2 size={12} /> Remove
                            </button>
                          )}
                          <h3 className="font-display text-lg text-navy border-b border-border pb-2 mb-4">
                            Director #{index + 1}
                          </h3>

                          <div className="grid gap-5 md:grid-cols-3">
                            <PersonalFields prefix={`directors.${index}.personal`} register={register} errors={errors} />
                            <div>
                              <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">International Passport No.</label>
                              <input
                                type="text"
                                placeholder="Passport number"
                                {...register(`directors.${index}.idNumber`)}
                                className="mt-2 w-full border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold"
                              />
                            </div>
                          </div>

                          <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mt-6 mb-3">Service Address</h4>
                          <div className="grid gap-5 md:grid-cols-3">
                            <AddressFields prefix={`directors.${index}.address`} register={register} errors={errors} watch={watch} />
                          </div>

                          <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mt-6 mb-3">Residential Address</h4>
                          <div className="grid gap-5 md:grid-cols-3">
                            <AddressFields prefix={`directors.${index}.residentialAddress`} register={register} errors={errors} watch={watch} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: SHARE CAPITAL & SHAREHOLDERS */}
                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-2xl text-navy">Share Capital & Shareholders</h2>
                      <p className="text-xs text-muted-foreground mt-1">Specify authorized capital and share allotment ratios.</p>
                    </div>

                    <div className="border border-border p-5 rounded-sm bg-stone/20">
                      <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70 block">
                        Total Company Issued Share Capital (ORDINARY)
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 1000000"
                        {...register("totalIssuedShareCapital", { valueAsNumber: true })}
                        className="mt-2 w-52 border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold font-mono"
                      />
                      <p className="text-[10px] text-muted-foreground mt-1">Minimum for Private Limited Companies is 100,000 units.</p>
                    </div>

                    <div className="flex justify-between items-center mt-6">
                      <h3 className="font-display text-xl text-navy">Shareholders</h3>
                      <Button
                        type="button"
                        onClick={() => appendShareholder({
                          type: "Individual",
                          personal: { ...DEFAULT_PERSONAL },
                          address: { ...DEFAULT_ADDRESS },
                          residentialAddress: { ...DEFAULT_ADDRESS },
                          idNumber: "",
                          shareNum: 0
                        })}
                        className="bg-navy text-primary-foreground text-xs h-9 rounded-sm flex items-center gap-1 hover:bg-navy-deep"
                      >
                        <Plus size={14} /> Add Shareholder
                      </Button>
                    </div>

                    <div className="space-y-8">
                      {shareholderFields.map((field, index) => {
                        const shareCount = watch(`shareholders.${index}.shareNum`) || 0;
                        const totalCap = watch("totalIssuedShareCapital") || 1;
                        const percent = ((shareCount / totalCap) * 100).toFixed(1);

                        return (
                          <div key={field.id} className="border border-border p-6 rounded-sm bg-stone/10 relative">
                            {shareholderFields.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeShareholder(index)}
                                className="absolute right-4 top-4 text-xs font-semibold uppercase tracking-wider text-destructive hover:underline flex items-center gap-1"
                              >
                                <Trash2 size={12} /> Remove
                              </button>
                            )}

                            <div className="flex justify-between items-center border-b border-border pb-2 mb-4 mr-20">
                              <h3 className="font-display text-lg text-navy">
                                Shareholder #{index + 1}
                              </h3>
                              <select
                                {...register(`shareholders.${index}.type`)}
                                className="border border-border bg-ivory text-xs px-2 py-0.5 focus:border-gold outline-none"
                              >
                                <option value="Individual">Individual</option>
                                <option value="Corporate">Corporate Entity</option>
                              </select>
                            </div>

                            <div className="grid gap-5 md:grid-cols-3">
                              <PersonalFields prefix={`shareholders.${index}.personal`} register={register} errors={errors} />
                              
                              <div>
                                <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">International Passport No.</label>
                                <input
                                  type="text"
                                  placeholder="Passport number"
                                  {...register(`shareholders.${index}.idNumber`)}
                                  className="mt-2 w-full border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold"
                                />
                              </div>

                              <div>
                                <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">Number of Shares Allotted</label>
                                <input
                                  type="number"
                                  placeholder="Ordinary Shares count"
                                  {...register(`shareholders.${index}.shareNum`, { valueAsNumber: true })}
                                  className="mt-2 w-full border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold font-mono"
                                />
                                <span className="text-[10px] text-emerald-600 font-semibold tracking-wide uppercase mt-1 block">
                                  Allotment Control: {percent}%
                                </span>
                              </div>
                            </div>

                            <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mt-6 mb-3">Service Address</h4>
                            <div className="grid gap-5 md:grid-cols-3">
                              <AddressFields prefix={`shareholders.${index}.address`} register={register} errors={errors} watch={watch} />
                            </div>

                            <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mt-6 mb-3">Residential Address</h4>
                            <div className="grid gap-5 md:grid-cols-3">
                              <AddressFields prefix={`shareholders.${index}.residentialAddress`} register={register} errors={errors} watch={watch} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: PERSONS OF SIGNIFICANT CONTROL (PSC) */}
                {step === 5 && (
                  <motion.div
                    key="step-5"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex justify-between items-center border-b border-border pb-3">
                      <div>
                        <h2 className="font-display text-2xl text-navy">Persons with Significant Control (PSC)</h2>
                        <p className="text-xs text-muted-foreground mt-1">Specify individuals holding significant interest or control (&gt;5% share/voting weight).</p>
                      </div>
                      <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy cursor-pointer">
                        <input
                          type="checkbox"
                          {...register("hasPsc")}
                          className="rounded-sm border-border text-navy focus:ring-gold"
                        />
                        Has PSC Details
                      </label>
                    </div>

                    {watch("hasPsc") && (
                      <div className="space-y-6">
                        <div className="flex justify-end">
                          <Button
                            type="button"
                            onClick={() => appendPsc({
                              personal: { ...DEFAULT_PERSONAL },
                              address: { ...DEFAULT_ADDRESS },
                              residentialAddress: { ...DEFAULT_ADDRESS },
                              idNumber: ""
                            })}
                            className="bg-navy text-primary-foreground text-xs h-9 rounded-sm flex items-center gap-1 hover:bg-navy-deep"
                          >
                            <Plus size={14} /> Add PSC Member
                          </Button>
                        </div>

                        {pscFields.length === 0 && (
                          <p className="text-center text-xs text-muted-foreground py-8">
                            Click 'Add PSC Member' to append controller records.
                          </p>
                        )}

                        {pscFields.map((field, index) => (
                          <div key={field.id} className="border border-border p-6 rounded-sm bg-stone/10 relative">
                            <button
                              type="button"
                              onClick={() => removePsc(index)}
                              className="absolute right-4 top-4 text-xs font-semibold uppercase tracking-wider text-destructive hover:underline flex items-center gap-1"
                            >
                              <Trash2 size={12} /> Remove
                            </button>
                            <h3 className="font-display text-lg text-navy border-b border-border pb-2 mb-4">
                              PSC Controller #{index + 1}
                            </h3>

                            <div className="grid gap-5 md:grid-cols-3">
                              <PersonalFields prefix={`pscs.${index}.personal`} register={register} errors={errors} />
                              <div>
                                <label className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">International Passport No.</label>
                                <input
                                  type="text"
                                  placeholder="Passport number"
                                  {...register(`pscs.${index}.idNumber`)}
                                  className="mt-2 w-full border border-border bg-ivory px-3 py-2.5 text-sm text-navy outline-none focus:border-gold"
                                />
                              </div>
                            </div>

                            <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mt-6 mb-3">Service Address</h4>
                            <div className="grid gap-5 md:grid-cols-3">
                              <AddressFields prefix={`pscs.${index}.address`} register={register} errors={errors} watch={watch} />
                            </div>

                            <h4 className="text-xs font-semibold uppercase tracking-wider text-navy mt-6 mb-3">Residential Address</h4>
                            <div className="grid gap-5 md:grid-cols-3">
                              <AddressFields prefix={`pscs.${index}.residentialAddress`} register={register} errors={errors} watch={watch} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* STEP 6: UPLOADS & SIGNATURES */}
                {step === 6 && (
                  <motion.div
                    key="step-6"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-display text-2xl text-navy">Corporate Documents & Signatures</h2>
                      <p className="text-xs text-muted-foreground mt-1">Upload identifying passport slips and draw digital signatures for all parties.</p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      {/* Document Upload grid */}
                      <div className="space-y-4 border border-border p-5 rounded-sm bg-stone/10">
                        <h3 className="font-display text-lg text-navy border-b border-border pb-1.5">1. Means of Identification</h3>
                        
                        {/* Witness ID */}
                        <div className="space-y-1.5">
                          <span className="text-[11px] font-semibold text-navy/80 uppercase tracking-wide">Witness ID (National ID)</span>
                          <input
                            type="file"
                            accept="image/*,application/pdf"
                            onChange={(e) => handleFileUpload("witness", e)}
                            className="block w-full text-xs text-navy file:mr-3 file:py-1 file:px-2.5 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-navy file:text-primary-foreground hover:file:bg-navy-deep"
                          />
                          {fileNames["witness"] && <p className="text-[10px] text-emerald-600 font-medium">✓ Loaded: {fileNames["witness"]}</p>}
                        </div>

                        {/* Secretary ID */}
                        <div className="space-y-1.5 border-t border-border/40 pt-3">
                          <span className="text-[11px] font-semibold text-navy/80 uppercase tracking-wide">Secretary ID (National ID)</span>
                          <input
                            type="file"
                            accept="image/*,application/pdf"
                            onChange={(e) => handleFileUpload("secretary", e)}
                            className="block w-full text-xs text-navy file:mr-3 file:py-1 file:px-2.5 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-navy file:text-primary-foreground hover:file:bg-navy-deep"
                          />
                          {fileNames["secretary"] && <p className="text-[10px] text-emerald-600 font-medium">✓ Loaded: {fileNames["secretary"]}</p>}
                        </div>

                        {/* Directors IDs */}
                        {formData.directors.map((_, idx) => (
                          <div key={idx} className="space-y-1.5 border-t border-border/40 pt-3">
                            <span className="text-[11px] font-semibold text-navy/80 uppercase tracking-wide">Director #{idx + 1} ID (Passport)</span>
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              onChange={(e) => handleFileUpload(`director_${idx}`, e)}
                              className="block w-full text-xs text-navy file:mr-3 file:py-1 file:px-2.5 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-navy file:text-primary-foreground hover:file:bg-navy-deep"
                            />
                            {fileNames[`director_${idx}`] && <p className="text-[10px] text-emerald-600 font-medium">✓ Loaded: {fileNames[`director_${idx}`]}</p>}
                          </div>
                        ))}
                      </div>

                      {/* Signatures Drawing Pad Grid */}
                      <div className="space-y-5">
                        <h3 className="font-display text-xl text-navy border-b border-border pb-1.5">2. Digital Authorization Signatures</h3>
                        
                        <div className="space-y-6 max-h-[500px] overflow-y-auto pr-1">
                          
                          {/* Witness Signature */}
                          <Controller
                            name="signatures.witness"
                            control={control}
                            render={({ field }) => (
                              <SignaturePad
                                value={field.value}
                                onChange={(val) => setValue("signatures.witness", val)}
                                label="Signature of Witness (Catherine Egbodo)"
                              />
                            )}
                          />

                          {/* Director(s) Signatures */}
                          {formData.directors.map((d, idx) => (
                            <Controller
                              key={idx}
                              name={`signatures.director_${idx}`}
                              control={control}
                              render={({ field }) => (
                                <SignaturePad
                                  value={field.value}
                                  onChange={(val) => setValue(`signatures.director_${idx}` as any, val)}
                                  label={`Signature of Director #${idx + 1} (${d.personal.lastName || "New"}, ${d.personal.firstName || "Director"})`}
                                />
                              )}
                            />
                          ))}

                          {/* Shareholder(s) Signatures */}
                          {formData.shareholders.map((s, idx) => (
                            <Controller
                              key={idx}
                              name={`signatures.shareholder_${idx}`}
                              control={control}
                              render={({ field }) => (
                                <SignaturePad
                                  value={field.value}
                                  onChange={(val) => setValue(`signatures.shareholder_${idx}` as any, val)}
                                  label={`Signature of Shareholder #${idx + 1} (${s.personal.lastName || "New"}, ${s.personal.firstName || "Shareholder"})`}
                                />
                              )}
                            />
                          ))}

                          {/* Secretary Signature */}
                          <Controller
                            name="signatures.secretary"
                            control={control}
                            render={({ field }) => (
                              <SignaturePad
                                value={field.value}
                                onChange={(val) => setValue("signatures.secretary", val)}
                                label="Signature of Secretary"
                              />
                            )}
                          />

                          {/* Deponent Signature */}
                          <Controller
                            name="signatures.deponent"
                            control={control}
                            render={({ field }) => (
                              <SignaturePad
                                value={field.value}
                                onChange={(val) => setValue("signatures.deponent", val)}
                                label="Signature of Deponent (Commissioner for Oaths)"
                              />
                            )}
                          />

                          {/* PSC Signatures */}
                          {formData.hasPsc && formData.pscs.map((p, idx) => (
                            <Controller
                              key={idx}
                              name={`signatures.psc_${idx}`}
                              control={control}
                              render={({ field }) => (
                                <SignaturePad
                                  value={field.value}
                                  onChange={(val) => setValue(`signatures.psc_${idx}` as any, val)}
                                  label={`Signature of PSC #${idx + 1} (${p.personal.lastName || "New"}, ${p.personal.firstName || "PSC"})`}
                                />
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 7: PREVIEW SUBMISSION */}
                {step === 7 && (
                  <motion.div
                    key="step-7"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6 text-sm"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="font-display text-2xl text-navy">Review & Compile Company Records</h2>
                        <p className="text-xs text-muted-foreground mt-1">Review full form parameters before sending files to our filing desk.</p>
                      </div>
                      <span className="text-xs font-semibold uppercase bg-gold/20 text-navy px-3 py-1 rounded-sm border border-gold/30">
                        Draft Compiled
                      </span>
                    </div>

                    <div className="space-y-6">
                      {/* Section 1: Company details */}
                      <div className="border border-border p-5 bg-stone/20 rounded-sm relative">
                        <button type="button" onClick={() => setStep(1)} className="absolute right-4 top-4 text-xs font-semibold text-gold hover:text-navy flex items-center gap-1">
                          <Edit3 size={12} /> Edit
                        </button>
                        <h3 className="font-display text-lg text-navy border-b border-border/60 pb-2 mb-4">Company Profile & Objects</h3>
                        <dl className="grid gap-y-3 gap-x-6 sm:grid-cols-2">
                          <div>
                            <dt className="text-xs font-semibold text-muted-foreground uppercase">Company Name</dt>
                            <dd className="mt-1 font-semibold text-navy">{formData.companyName}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-muted-foreground uppercase">Email Address</dt>
                            <dd className="mt-1 text-navy">{formData.email}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-muted-foreground uppercase">Principal Activity</dt>
                            <dd className="mt-1 text-navy">{formData.principalActivity}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-muted-foreground uppercase">Specific Activity</dt>
                            <dd className="mt-1 text-navy">{formData.specificActivity}</dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="text-xs font-semibold text-muted-foreground uppercase">Description of Objects</dt>
                            <dd className="mt-1 text-navy whitespace-pre-wrap">{formData.activityDescription}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-muted-foreground uppercase">Registered Office Address</dt>
                            <dd className="mt-1 text-navy">
                              {formData.registeredAddress.houseNumber} {formData.registeredAddress.streetName}, {formData.registeredAddress.city}, {formData.registeredAddress.lga}, {formData.registeredAddress.state} State, {formData.registeredAddress.country}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-muted-foreground uppercase">Head Office Address</dt>
                            <dd className="mt-1 text-navy">
                              {formData.sameAsRegistered ? "Same as Registered Address" : (
                                `${formData.headOfficeAddress.houseNumber} ${formData.headOfficeAddress.streetName}, ${formData.headOfficeAddress.city}, ${formData.headOfficeAddress.lga}, ${formData.headOfficeAddress.state} State, ${formData.headOfficeAddress.country}`
                              )}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {/* Section 2: Witness & Secretary */}
                      <div className="border border-border p-5 bg-stone/20 rounded-sm relative">
                        <button type="button" onClick={() => setStep(2)} className="absolute right-4 top-4 text-xs font-semibold text-gold hover:text-navy flex items-center gap-1">
                          <Edit3 size={12} /> Edit
                        </button>
                        <h3 className="font-display text-lg text-navy border-b border-border/60 pb-2 mb-4">Witness & Secretary</h3>
                        <div className="grid gap-6 sm:grid-cols-2">
                          <div>
                            <h4 className="text-xs font-bold text-navy uppercase mb-2">Witness</h4>
                            <p className="text-navy font-semibold">{formData.witness.personal.lastName}, {formData.witness.personal.firstName}</p>
                            <p className="text-xs text-muted-foreground">{formData.witness.personal.occupation} · {formData.witness.personal.phoneNumber}</p>
                            <p className="text-xs mt-1 text-navy">{formData.witness.address.houseNumber} {formData.witness.address.streetName}, {formData.witness.address.city}, {formData.witness.address.state}</p>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-navy uppercase mb-2">Secretary ({formData.secretaryType})</h4>
                            <p className="text-navy font-semibold">{formData.secretary.personal.lastName}, {formData.secretary.personal.firstName}</p>
                            <p className="text-xs text-muted-foreground">ID: {formData.secretary.idNumber}</p>
                            <p className="text-xs text-muted-foreground">Contact: {formData.secretary.personal.phoneNumber} · {formData.secretary.personal.email}</p>
                          </div>
                        </div>
                      </div>

                      {/* Section 3: Directors */}
                      <div className="border border-border p-5 bg-stone/20 rounded-sm relative">
                        <button type="button" onClick={() => setStep(3)} className="absolute right-4 top-4 text-xs font-semibold text-gold hover:text-navy flex items-center gap-1">
                          <Edit3 size={12} /> Edit
                        </button>
                        <h3 className="font-display text-lg text-navy border-b border-border/60 pb-2 mb-4">Board of Directors</h3>
                        <div className="space-y-4">
                          {formData.directors.map((d, idx) => (
                            <div key={idx} className="text-xs border-b border-border/40 pb-2.5 last:border-0 last:pb-0">
                              <span className="font-semibold text-navy">Director #{idx + 1}: {d.personal.lastName}, {d.personal.firstName} {d.personal.otherName}</span>
                              <p className="text-muted-foreground mt-0.5">Passport ID: {d.idNumber} | Nationality: {d.personal.nationality} | Occupation: {d.personal.occupation}</p>
                              <p className="text-muted-foreground">Address: {d.address.houseNumber} {d.address.streetName}, {d.address.city}, {d.address.state}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Section 4: Shareholders */}
                      <div className="border border-border p-5 bg-stone/20 rounded-sm relative">
                        <button type="button" onClick={() => setStep(4)} className="absolute right-4 top-4 text-xs font-semibold text-gold hover:text-navy flex items-center gap-1">
                          <Edit3 size={12} /> Edit
                        </button>
                        <h3 className="font-display text-lg text-navy border-b border-border/60 pb-2 mb-4">Share Capital & Shareholders</h3>
                        <div className="mb-4 text-navy">
                          <span className="text-xs text-muted-foreground uppercase font-semibold">Total Issued Capital:</span> <span className="font-mono font-bold text-navy">{formData.totalIssuedShareCapital.toLocaleString()} ORDINARY units</span>
                        </div>
                        <div className="space-y-4">
                          {formData.shareholders.map((s, idx) => (
                            <div key={idx} className="text-xs border-b border-border/40 pb-2.5 last:border-0 last:pb-0">
                              <div className="flex justify-between">
                                <span className="font-semibold text-navy">Shareholder #{idx + 1} ({s.type}): {s.personal.lastName}, {s.personal.firstName}</span>
                                <span className="font-mono font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 border border-emerald-100 rounded-sm">
                                  {s.shareNum.toLocaleString()} units ({((s.shareNum / formData.totalIssuedShareCapital) * 100).toFixed(1)}%)
                                </span>
                              </div>
                              <p className="text-muted-foreground mt-0.5">Passport: {s.idNumber} | Contact: {s.personal.phoneNumber}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Section 5: PSC Details */}
                      {formData.hasPsc && (
                        <div className="border border-border p-5 bg-stone/20 rounded-sm relative">
                          <button type="button" onClick={() => setStep(5)} className="absolute right-4 top-4 text-xs font-semibold text-gold hover:text-navy flex items-center gap-1">
                            <Edit3 size={12} /> Edit
                          </button>
                          <h3 className="font-display text-lg text-navy border-b border-border/60 pb-2 mb-4">Significant Controllers (PSC)</h3>
                          <div className="space-y-4">
                            {formData.pscs.map((p, idx) => (
                              <div key={idx} className="text-xs border-b border-border/40 pb-2.5 last:border-0 last:pb-0">
                                <span className="font-semibold text-navy">PSC #{idx + 1}: {p.personal.lastName}, {p.personal.firstName}</span>
                                <p className="text-muted-foreground mt-0.5">Passport ID: {p.idNumber} | Phone: {p.personal.phoneNumber} | Email: {p.personal.email}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  </motion.div>
                )}

                {/* STEP 8: SUCCESS STATE */}
                {step === 8 && (
                  <motion.div
                    key="step-8"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-2">
                      <Check size={36} className="stroke-[3]" />
                    </div>
                    
                    <div className="space-y-2">
                      <h2 className="font-display text-3xl text-navy">Filing Data Submitted Successfully</h2>
                      <p className="text-sm text-muted-foreground max-w-md mx-auto">
                        Your Company / Association Registration files have been securely logged. A corporate advisor is verifying your allotments and signatures.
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
                        <span>Filing Desk: CAC Limited/GTE Desk</span>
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
              {step < 8 && (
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

                  {step < 7 ? (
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

// Sub-components to keep code clean and readable
function AddressFields({ prefix, register, errors, watch }: { prefix: string; register: any; errors: any; watch: any }) {
  const selectedState = watch(`${prefix}.state`);
  const lgas = getLgasForState(selectedState);

  return (
    <>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Country</label>
        <input
          type="text"
          defaultValue="Nigeria"
          {...register(`${prefix}.country`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">State</label>
        <select
          {...register(`${prefix}.state`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        >
          <option value="">Select State</option>
          {NIGERIAN_STATES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">LGA</label>
        <select
          disabled={!selectedState}
          {...register(`${prefix}.lga`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        >
          <option value="">Select LGA</option>
          {lgas.map(lga => (
            <option key={lga} value={lga}>{lga}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">City/Town/Village</label>
        <input
          type="text"
          placeholder="City name"
          {...register(`${prefix}.city`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Postal Code</label>
        <input
          type="text"
          placeholder="e.g. 100001"
          {...register(`${prefix}.postalCode`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold font-mono"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">House/Building No.</label>
        <input
          type="text"
          placeholder="e.g. Suite 4"
          {...register(`${prefix}.houseNumber`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div className="md:col-span-3">
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Street Name</label>
        <input
          type="text"
          placeholder="Street address"
          {...register(`${prefix}.streetName`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
    </>
  );
}

function PersonalFields({ prefix, register, errors }: { prefix: string; register: any; errors: any }) {
  return (
    <>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Last Name</label>
        <input
          type="text"
          placeholder="Surname"
          {...register(`${prefix}.lastName`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">First Name</label>
        <input
          type="text"
          placeholder="Given name"
          {...register(`${prefix}.firstName`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Other Name</label>
        <input
          type="text"
          placeholder="Middle name"
          {...register(`${prefix}.otherName`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Date of Birth</label>
        <input
          type="date"
          {...register(`${prefix}.dob`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Gender</label>
        <select
          {...register(`${prefix}.gender`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Nationality</label>
        <input
          type="text"
          defaultValue="Nigerian"
          {...register(`${prefix}.nationality`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Occupation</label>
        <input
          type="text"
          placeholder="e.g. Business Manager"
          {...register(`${prefix}.occupation`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Phone Number</label>
        <input
          type="tel"
          placeholder="Phone"
          {...register(`${prefix}.phoneNumber`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">Email Address</label>
        <input
          type="email"
          placeholder="email@example.com"
          {...register(`${prefix}.email`)}
          className="mt-2 w-full border border-border bg-ivory px-3 py-2 text-xs text-navy outline-none focus:border-gold"
        />
      </div>
    </>
  );
}
