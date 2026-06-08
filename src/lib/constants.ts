export const PRODUCT_TYPES = [
    "Refrigerator",
    "Microwave",
    "TV",
    "Washing Machine",
    "Air Conditioner",
    "Small Appliance",
    "Power Tool",
    "Other"
];

export const DAMAGE_OPTIONS: Record<string, string[]> = {
    "Refrigerator": [
        "Not Cooling",
        "Leaking Water",
        "Strange Noise",
        "Ice Maker Issue",
        "Door Seal Broken",
        "No Power",
        "Other"
    ],
    "Microwave": [
        "Not Heating",
        "Plate Not Turning",
        "Sparks Inside",
        "Buttons Not Working",
        "Door Latch Broken",
        "No Power",
        "Other"
    ],
    "TV": [
        "Screen Broken/Cracked",
        "No Picture",
        "No Sound",
        "Lines on Screen",
        "Remote Issue",
        "No Power",
        "Other"
    ],
    "Washing Machine": [
        "Not Spinning",
        "Not Draining",
        "Leaking Water",
        "Excessive Vibration",
        "Door Locked",
        "Error Code",
        "No Power",
        "Other"
    ],
    "Air Conditioner": [
        "Not Cooling",
        "Leaking Water",
        "Remote Not Working",
        "Strange Smell",
        "Noisy Unit",
        "No Power",
        "Other"
    ],
    "Power Tool": [
        "Motor Burned",
        "Trigger Stuck",
        "Chuck Stuck",
        "Battery Issue",
        "Power Cord Damaged",
        "Other"
    ],
    "Small Appliance": [
        "Not Turning On",
        "Overheating",
        "Physical Damage",
        "Other"
    ],
    "default": [
        "Power Issue",
        "Physical Damage",
        "Sound/Audio Issue",
        "Software/Error",
        "Other"
    ]
};
