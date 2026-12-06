const mongoose = require("mongoose");
const slugify = require("slugify");



const productSchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true,
        trim: true,
        required: [true, "This must have a name"]
    },
    slug: {
        type: String,
        unique: true
    },
    price: {
        type: Number,
        required: [true, "This must have a price"]
    },
    category: {
        type: [String],
        required: [true, "This must have a category"]
    },
    color: {
        type: String,
        required: [true, "This must have a color"]
    },
    discount: {
        type: Number
    },
    details: {
        heading: {
            type: String,
            required: [true, "This must have a heading"]
        },
        description: {
            type: String,
            required: [true, "This must have a description"]
        },
        specifications: {
            modelNo: {
                type: String,
                required: [true, "This must have a modelNo"]
            },
            function: {
                type: String,
                required: [true, "This must have a function"]
            },
            category: {
                type: String,
                required: [true, "This must have a collection"]
            },
            gender: {
                type: String,
                required: [true, "This must have a gender"]
            }
        },
        caseDetails: {
            material: {
                type: String,
                required: [true, "This must have a material"]
            },
            color: {
                type: String,
                required: [true, "This must have a color"]
            },
            shape: {
                type: String,
                required: [true, "This must have a shape"]
            },
            thickness: {
                meassurement: {
                    type: String,
                    required: [true, "This must have a meassurement"]
                },
                unit: {
                    type: String,
                    required: [true, "This must have a unit"]
                }
            },
            width: {
                meassurement: {
                    type: String,
                    required: [true, "This must have a meassurement"]
                },
                unit: {
                    type: String,
                    required: [true, "This must have a unit"]
                }
            },
            length: {
                meassurement: {
                    type: String,
                    required: [true, "This must have a meassurement"]
                },
                unit: {
                    type: String,
                    required: [true, "This must have a unit"]
                }
            }
        },
        movementAndDisplay: {
            movement: {
                type: String,
                required: [true, "This must have a movement"]
            },
            dialColor: {
                type: [String],
                required: [true, "This must have a dialColor"]
            }
        },
        strapDetails: {
            material: {
                type: String,
                required: [true, "This must have a material"]
            },
            color: {
                type: String,
                required: [true, "This must have a color"]
            },
            width: {
                meassurement: {
                    type: String,
                    required: [true, "This must have a meassurement"]
                },
                unit: {
                    type: String,
                    required: [true, "This must have a unit"]
                }
            },
            lockMechanism: {
                type: String,
                required: [true, "This must have a lockMechanism"]
            }
        },
        durabilityAndWarranty: {
            waterResistance: {
                type: String,
                required: [true, "This must have a material"]
            },
            warrantyPeriod: {
                meassurement: {
                    type: String,
                    required: [true, "This must have a meassurement"]
                },
                unit: {
                    type: String,
                    required: [true, "This must have a unit"]
                }
            },
            lockMechanism: {
                type: String,
                required: [true, "This must have a lockMechanism"]
            }
        },
        moreInfo: {
            type: String
        },
        warrantySummary: {
            type: String,
            required: [true, "This must have a dialColor"]
        }
    },
    returnPolicy: {
        type: Boolean,
        default: true
    },
    inStock: {
        type: Boolean,
        default: true
    },
    active: {
        type: Boolean,
        default: true
    }
});


productSchema.pre("save", function() {
    if (!this.isModified("name")) return;

    this.slug = slugify(this.name, {
        lower: true,
        strict: true,
        trim: true
    });
});



const Product = mongoose.model("Product", productSchema);

module.exports = Product;