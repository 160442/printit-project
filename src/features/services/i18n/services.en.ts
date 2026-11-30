import type { ServicesDictionary } from './services.ar'

/** English copy of the Services feature. */
export const servicesEn: ServicesDictionary = {
  nav: {
    services: 'Services',
  },
  servicesPage: {
    title: 'What would you like us to make?',
    subtitle: 'Pick the path that fits your case and we will guide you step by step until your quote arrives.',
    optionsAria: 'Service paths',
  },
  options: {
    FROM_IMAGE: {
      title: 'Order a part from an image',
      description:
        'Have a picture of the part you want? Upload it and tell us the dimensions, and we will prepare a printing quote.',
      cta: 'Start with a photo',
    },
    BROKEN_PART: {
      title: 'Repair a broken part',
      description:
        'Did a part of your appliance break? Photograph it with its installation spot and tell us the device name, and we will make a suitable replacement.',
      cta: 'Start the repair',
    },
  },
  wizard: {
    stepsAria: 'Part request stages',
    stepProgress: (current, total) => `Step ${current} of ${total}`,
    steps: {
      photos: 'Part Photos',
      measurements: 'Measurements',
      specifications: 'Usage & Material',
      review: 'Review & Submit',
    },
    headings: {
      photos: 'Let’s start with a photo.',
      measurements: 'Measurements',
      specifications: 'Usage & Material',
      review: 'Review & Submit',
    },
    placeholder: {
      title: 'This stage is coming soon',
      body: 'Your details and photos are saved, and you can go back to the photos stage at any time.',
      back: 'Back: Usage & Material',
    },
  },
  photos: {
    partInfoTitle: 'Part Information',
    partName: {
      label: 'What part do you need?',
      placeholder: 'Washing machine door handle',
    },
    manufacturerModel: {
      label: 'Brand & Model · Optional',
      placeholder: 'Beko · WMB 61031',
    },
    front: {
      title: 'Front photo',
      hint: 'Show the overall look of the part, its details, damage or missing sections.',
    },
    installation: {
      title: 'Installation location',
      hint: 'Show where the part will be installed, with surrounding components and mounting points.',
    },
    guidelines: {
      title: 'Clearer Photos, Better Results.',
      body: 'Place the part on a light surface and clearly show any damage and mounting points. A photo alone is not enough to determine precise measurements.',
    },
    additional: {
      title: 'Drag part photos here.',
      hint: 'Or upload from your device · JPG or PNG · Up to 10 MB per image.',
      choose: 'Choose photos',
      limitReached: 'You reached the limit of additional photos.',
      counter: (count, max) => `${count} / ${max} additional photos`,
    },
    next: 'Next: Measurements',
  },
  uploader: {
    required: 'Required',
    optional: 'Optional',
    choose: 'Choose a photo',
    dropHere: 'Or drag and drop here · JPG or PNG · Up to 10 MB',
    ready: 'Photo ready',
    remove: 'Remove',
    replace: 'Replace',
    removeNamed: (name) => `Remove photo ${name}`,
    replaceNamed: (name) => `Replace photo ${name}`,
    errors: {
      invalidType: (name) => `“${name}” is not supported. Only JPG or PNG images are allowed.`,
      tooLarge: (name, maxMb) => `“${name}” is larger than ${maxMb} MB.`,
      duplicate: (name) => `“${name}” was already added.`,
      tooMany: (max) => `You can add up to ${max} additional photos.`,
    },
  },
  validation: {
    partNameMin: 'Enter the part name (at least 3 characters).',
    partNameMax: 'The part name is too long (180 characters max).',
    manufacturerModelMax: 'Brand & model is too long (120 characters max).',
    frontRequired: 'Add the front photo of the part.',
    installationRequired: 'Add the installation location photo.',
    invalidImage: 'This image is not valid. Use JPG or PNG up to 10 MB.',
    additionalMax: 'Too many additional photos.',
  },
}
