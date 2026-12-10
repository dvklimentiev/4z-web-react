export default {
  product: {
    name: '4Z Dispatcher',
  },

  mobileNotice: {
    message:
      'The current screen resolution does not meet the minimum requirements of the application.',
  },

  common: {
    actions: {
      close: 'Close',
      save: 'Save',
      confirm: 'OK',
      add: 'Add',
      cancel: 'Cancel',
      configure: 'Configure',
      retry: 'Retry',
      delete: 'Delete',
    },

    status: {
      saved: 'Saved',
      loading: 'Loading',
      saving: 'Saving...',
    },

    boolean: {
      yes: 'Yes',
      no: 'No',
    },
  },

  language: {
    label: 'Language',
    auto: 'System',
    ru: 'Russian',
    en: 'English',
  },

  schemes: {
    zoomLabel: 'Zoom',
    sidebar: {
      searchPlaceholder: 'Search',
      empty: 'Nothing found',
      collapse: 'Collapse',
      expand: 'Expand',
      untitled: 'Untitled',
    },
    contextMenu: {
      create: 'New scheme',
      edit: 'Edit',
      rename: 'Rename',
      addToWidget: 'Add to widget',
      removeFromWidget: 'Remove from widget',
      remove: 'Delete',
    },
    profileForm: {
      editTitle: 'Edit scheme',
      createTitle: 'New scheme',
      createInTitle: 'New scheme in “{{name}}”',

      fields: {
        name: 'Name',
        description: 'Description',
      },
      errors: {
        nameRequired: 'Enter a scheme name',
        save: 'Unable to save the scheme',
      },
    },

    emptyState: {
      selectFromList: 'Select a scheme from the list',
    },

    editor: {
      back: 'Back',
      title: 'Scheme editor: {{name}}',
      windows: {
        parameterPicker: 'Select parameter',
        dataSource: 'Data source',
        exportModel: 'Export data model',
      },
    },

    errors: {
      listLoad: 'Unable to load schemes',
      unitRequired: 'No organizational unit was specified for loading schemes',
      detailLoad: 'Unable to load the scheme',
      schemeRequired: 'No scheme selected',
      update: 'Unable to update the scheme',
      create: 'Unable to create the scheme',
      editorSchemeRequired: 'No scheme selected for editing',
      save: 'Unable to save the scheme',
      remove: 'Unable to delete the scheme',
      commandNotAssigned: 'No command assigned',
      commandSend: 'Unable to send the command',
    },

    confirmations: {
      removeWithChildren:
        'Delete the “{{name}}” scheme and all its child items?',
    },
  },

  maintenance: {
    demoNotice: 'Demo tasks. Changes last until this tab is closed.',
    empty: 'No scheduled maintenance',
    unknownName: 'Unnamed task',
    viewLabel: 'Display mode',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    dragHint: 'Drag a task to another column or select its status on the card.',
    emptyColumn: 'Drop a task here',
    timelineEmpty: 'No tasks match the filters for the selected month',
    views: {
      cards: 'Cards',
      timeline: 'Timeline',
      board: 'Board',
    },
    statuses: {
      upcoming: 'Upcoming',
      in_progress: 'In progress',
      completed: 'Completed',
      progress: 'In progress',
      done: 'Completed',
    },
    fields: {
      name: 'Task',
      date: 'Date',
      level: 'Importance',
      status: 'Status',
    },
    loading: 'Loading maintenance tasks...',
    refresh: 'Refresh',
    boardUnavailable: 'Board is not available yet',
    emptyPage: 'No maintenance tasks yet',
    previousPage: 'Previous',
    nextPage: 'Next',
    page: 'Page {{number}}',
    timelinePageNotice: 'Showing task dates from the current list page.',
    withoutDate:
      'Without a date: {{count}}. These tasks are available as cards.',
    errors: {
      load: 'Unable to load maintenance tasks',
      scopeRequired: 'Organization or linked equipment is not specified',
      invalidResponse: 'The server returned an invalid task list',
    },
    add: 'Add task',
    create: {
      title: 'Add maintenance task',
      typeTitle: 'New task type for the organization',
      type: 'Task type',
      chooseType: 'Select a task type',
      typesLoading: 'Updating task types...',
      typesFailed: 'Unable to load task types',
      typesEmpty: 'No task types available yet. Create a new type.',
      moreTypes: 'Update types',
      newType: 'New type',
      name: 'Name',
      description: 'Description',
      date: 'Date and time',
      save: 'Create task',
      saveType: 'Create type',
      sending: 'Saving...',
      nameRequired: 'Enter a name',
      typeRequired: 'Select a task type',
      invalidDate: 'Invalid date',
      failed: 'Unable to save data',
      typeForbidden: 'Only administrators can add maintenance types.',
      typesEmptyForUser:
        'No maintenance types are available. Contact an administrator.',
    },
    manage: {
      types: 'Maintenance types',
      typeDetails: 'Maintenance type',
      backTypes: 'Back to types',
      edit: 'Edit',
      editWork: 'Edit maintenance task',
      editType: 'Edit maintenance type',
      save: 'Save',
      remove: 'Delete',
      removing: 'Deleting...',
      denied: 'Only administrators can manage maintenance types.',
      emptyTypes: 'No maintenance types yet.',
      emptyForAdmin:
        'No types are available. Return to the task list and open Maintenance types.',
      scope: 'Catalog',
      shared: 'Shared across organizations',
      organization: 'Organization type',
      loadFailed: 'Unable to load the data.',
      notFound: 'The record has been deleted or is no longer available.',
      removeFailed: 'Unable to delete the record.',
      deleteNotConfirmed:
        'The server did not confirm soft deletion. Refresh the list and check the record.',
      confirmWork: 'Delete task “{{name}}”?',
      confirmType: 'Delete type “{{name}}”?',
      confirmSharedType:
        'Delete shared type “{{name}}”? This type is available to all organizations.',
    },
    filters: {
      search: 'Task name',
      searchPlaceholder: 'Search by name',
      allTypes: 'All types',
      allStatuses: 'All statuses',
      from: 'Date from',
      to: 'Date to',
      reset: 'Reset filters',
      invalidRange: 'The start date cannot be later than the end date.',
      noResults: 'No tasks match the selected filters.',
      found: 'Found: {{count}}',
      typeFallback: 'Type #{{id}}',
      period: 'Period',
      periodPlaceholder: 'Select a date range',
      clearPeriod: 'Clear date range',
    },
    details: {
      title: 'Maintenance task',
      back: 'Back to tasks',
      open: 'Open task: {{name}}',
      noDescription: 'No description provided.',
      loadFailed: 'Unable to load the task. Please try again.',
      notFound: 'The task has been deleted or is no longer available.',
    },
  },

  malfunctions: {
    views: {
      label: 'Malfunction display mode',
      list: 'List',
      board: 'Board',
    },
    board: {
      hint: 'Drag a card using the ⠿ handle or select its status.',
      saving: 'Saving status...',
      emptyColumn: 'Drop a malfunction here',
      unknownState: 'Unknown status',
      open: 'Open malfunction: {{name}}',
    },

    actions: {
      add: 'Add malfunction',
    },
    list: {
      loading: 'Loading malfunctions...',
      empty: 'No malfunctions available',
      unknownName: 'Unnamed malfunction',

      filters: {
        period: 'Period',
        periodPlaceholder: 'Select a period',
        level: 'Importance level',
        state: 'Status',
        allLevels: 'All levels',
        allStates: 'All statuses',
        apply: 'Apply',
        reset: 'Reset',
        invalidPeriod: 'The start date cannot be later than the end date',
      },

      columns: {
        id: 'ID',
        name: 'Malfunction',
        level: 'Level',
        state: 'Status',
        date: 'Date',
        actions: 'Actions',
      },
    },

    create: {
      title: 'Add malfunction',
      typePlaceholder: 'Select malfunction type',
      typesLoading: 'Loading types...',
      typesEmpty: 'No malfunction types available',
      cancel: 'Cancel',
      submit: 'Create',
      sending: 'Creating...',
      submitDisabled: 'Submission will be enabled after checking the API',
      levelPlaceholder: 'Select an importance level',
      datePlaceholder: 'Select date and time',
      timeCaption: 'Time',

      fields: {
        type: 'Malfunction type',
        name: 'Name',
        description: 'Description',
        level: 'Importance level',
        date: 'Occurrence date',
        state: 'Initial status',
      },
    },

    detail: {
      title: 'Malfunction #{{id}}',
      loading: 'Loading malfunction details...',

      fields: {
        id: 'ID',
        name: 'Name',
        description: 'Description',
        type: 'Malfunction type',
        level: 'Importance level',
        state: 'Status',
        date: 'Occurrence date',
        unit: 'Organization',
        part: 'Equipment',
        component: 'Component',
        parent: 'Parent equipment',
        source: 'Source',
        message: 'Message',
      },
    },

    states: {
      detected: 'Detected',
      inProgress: 'In progress',
      resolved: 'Resolved',
      closed: 'Closed',
    },

    stateActions: {
      inProgress: 'Start work',
      resolved: 'Resolve',
      closed: 'Close',
    },

    errors: {
      listLoad: 'Unable to load malfunctions',
      typesLoad: 'Unable to load malfunction types',
      create: 'Unable to create malfunction',
      typeRequired: 'Select a malfunction type',
      invalidDate: 'Invalid occurrence date',
      nameRequired: 'Enter a malfunction name',
      descriptionRequired: 'Enter a malfunction description',
      levelInvalid: 'Select an importance level from 1 to 10',
      detailLoad: 'Unable to load malfunction details',
      invalidId: 'Invalid malfunction identifier',
      stateInvalid: 'Invalid malfunction status',
      stateUpdate: 'Unable to change malfunction status',
    },
  },

  malfunctionTypes: {
    actions: {
      open: 'Malfunction types',
      add: 'Add type',
    },

    list: {
      title: 'Malfunction types',
      loading: 'Loading malfunction types...',
      empty: 'No malfunction types',
      back: 'Back to malfunctions',
      edit: 'Edit',
      remove: 'Delete',
      removing: 'Deleting...',
      confirmRemove: 'Delete the selected malfunction type?',

      columns: {
        name: 'Name',
        description: 'Description',
        level: 'Importance level',
        actions: 'Actions',
      },
    },

    create: {
      title: 'Add malfunction type',
      cancel: 'Cancel',
      submit: 'Create type',
      sending: 'Creating...',

      fields: {
        name: 'Name',
        description: 'Description',
        level: 'Importance level',
      },
    },

    edit: {
      title: 'Edit malfunction type',
      loading: 'Loading malfunction type...',
      submit: 'Save',
      sending: 'Saving...',
    },

    errors: {
      invalidUnit: 'Unable to determine the organization',
      nameRequired: 'Enter a malfunction type name',
      levelInvalid: 'Select an importance level from 1 to 10',
      create: 'Unable to create the malfunction type',
      listLoad: 'Unable to load malfunction types',
      invalidId: 'Invalid malfunction type identifier',
      remove: 'Unable to delete the malfunction type',
      load: 'Unable to load the malfunction type',
      update: 'Unable to save the malfunction type',
    },
  },

  cameras: {
    refresh: 'Refresh',
    loading: 'Loading video cameras…',
    empty: 'No video cameras on this page.',
    previous: 'Previous',
    next: 'Next',
    page: 'Page {{page}}',
    enabled: 'Enabled',
    disabled: 'Disabled',
    unknown: 'Unknown',
    columns: {
      name: 'Name',
      ip: 'IP address',
      port: 'RTSP port',
      description: 'Description',
      status: 'Configuration status',
    },
    errors: {
      context: 'Unable to determine equipment or organization.',
      connection: 'No server connection. Try again later.',
      timeout: 'The server did not respond in time.',
      unauthorized: 'Authentication required. Please sign in again.',
      load: 'Unable to load video cameras.',
      format: 'The server returned an unexpected camera list format.',
    },
    filters: {
      search: 'Camera name',
      searchPlaceholder: 'Enter a name',
      status: 'Configuration status',
      all: 'All',
      enabled: 'Enabled',
      disabled: 'Disabled',
      apply: 'Search',
      reset: 'Reset',
      empty: 'No cameras match the selected filters on this page.',
    },
    preview: {
      stop: 'Stop preview',
      play: 'Play',
      error: 'Unable to open video. Code: {{code}}',
      status: {
        idle: 'Click the camera call button to open the test video.',
        inviting: 'Requesting video from the emulator…',
        negotiating: 'Setting up the video connection…',
        connecting: 'Waiting for video…',
        playing: 'Video is playing',
        playbackBlocked: 'Autoplay was blocked. Click Play to start playback.',
      },
    },
    form: {
      emulatorTitle: 'Test mode: emulator',
      emulatorHint:
        'All cards use the same test source. Camera settings from this form are not sent to the emulator.',
      emulatorTarget: 'Node: {{uid}}. Source: {{camera}}.',
      emulatorPending:
        'The test source is configured. WebRTC connection is not implemented yet.',
      emulatorInvalidConfig:
        'Specify the test node UID and source name in the emulator configuration.',
      previewMissingEquipmentUid:
        'The station UID required to connect to the edge PC is missing.',
      add: 'Add video camera',
      createTitle: 'Create video camera',
      editTitle: 'Edit video camera',
      editCamera: 'Edit camera “{{name}}”',
      loading: 'Loading camera settings…',
      newPassword: 'New password',
      passwordHint: 'Leave empty to keep the current password.',
      preview: 'Preview',
      previewCreate: 'Save the camera first.',
      previewUnavailable: 'Preview connection is not configured yet.',
      call: 'Call camera',
      fields: {
        name: 'Name',
        ip: 'IP address',
        port: 'RTSP port',
        path: 'RTSP path',
        login: 'Login',
        password: 'Password',
        description: 'Description',
        enabled: 'Configuration status',
      },
      errors: {
        load: 'Unable to load camera settings.',
        save: 'Unable to save the camera.',
        nameRequired: 'Enter a camera name.',
        ipInvalid: 'Enter a valid IPv4 address.',
        portInvalid: 'Port must be an integer between 1 and 65535.',
        enabledRequired: 'Select the camera status.',
        notFound: 'Camera not found.',
        invalidData: 'The server rejected the data. Check the form fields.',
      },
    },
  },

  equipment: {
    sidebar: {
      searchPlaceholder: 'Search',
      empty: 'Nothing found',
      collapse: 'Collapse',
      expand: 'Expand',
      untitled: 'Untitled',
    },
    emptyState: {
      selectFromList: 'Select equipment from the list',
    },

    detail: {
      back: 'Back',

      tabs: {
        equipment: {
          overview: 'Overview',
          options: 'Properties',
          certificates: 'Certificates',
          events: 'Events',
          cameras: 'Video cameras',
        },

        sensor: {
          overview: 'General',
          options: 'Additional',
          parameters: 'Parameters',
          events: 'Events',
          malfunctions: 'Malfunctions',
          maintenance: 'Scheduled maintenance',
        },
      },

      placeholders: {
        parameters: 'No parameters available',
        certificates: 'No certificates available',
        events: 'No events available',
        default: 'No data available',
        malfunctions: 'No malfunctions available',
      },

      parameters: {
        loading: 'Loading parameters...',
        viewLabel: 'Parameter view',
        list: 'List',
        cards: 'Cards',
      },

      fields: {
        id: 'ID',
        serialNumber: 'Serial number',
        model: 'Model',
        manufactureDate: 'Date of manufacture',
        saleDate: 'Date of sale',
        name: 'Name',
        organization: 'Organization',
        modelType: 'Model type',
        portable: 'Portable',
        description: 'Description',
        location: 'Location',
        documentation: 'Documentation',
        number: 'Number',
        macAddress: 'MAC address',
        manufacturer: 'Manufacturer',
        firmwareVersion: 'Firmware version',
        equipment: 'Equipment',
        uin: 'UIN',
        errors: 'Errors',
      },

      certificate: {
        title: 'Certificate #{{id}}',

        fields: {
          id: 'ID',
          date: 'Date',
          certificateAuthority: 'Certificate authority',
          expiry: 'Validity period',
          type: 'Type',
          state: 'Status',
          node: 'Node',
          subject: 'Owner',
          issuer: 'Issuer',
          serialNumber: 'Serial number',
        },
      },

      event: {
        title: 'Event #{{id}}',

        fields: {
          id: 'ID',
          time: 'Time',
          level: 'Level',
          message: 'Message',
          qualityOfService: 'Quality of service',
          sourceId: 'Source ID',
          sourceType: 'Source type',
          eventType: 'Event type',
        },
      },

      overview: {
        defaultGroupName: 'Parameters',
        schemeNotAssigned: 'No scheme assigned',

        columns: {
          id: 'ID',
          parameter: 'Parameter',
          property: 'Property',
          type: 'Type',
          unit: 'Unit',
        },
      },
    },

    errors: {
      treeLoad: 'Unable to load equipment',
      unitRequired: 'No facility was specified for loading equipment',
      userRequired: 'No user was specified for the access check',
      invalidItem: 'Invalid equipment item type',
      detailLoad: 'Unable to load equipment data',
      parametersLoad: 'Unable to load sensor parameters',
      invalidUnit: 'Unable to determine the organization',
      invalidEquipment: 'Unable to determine the equipment',
    },
  },

  archive: {
    parameterPicker: {
      title: 'Select parameter',
      alreadyAdded: 'This parameter has already been added',
    },
    parameters: {
      defaultName: 'Parameter {{id}}',
    },
    sidebar: {
      searchPlaceholder: 'Search',
      empty: 'No datasets available',
      collapse: 'Collapse',
      expand: 'Expand',
      untitled: 'Untitled',
    },
    contextMenu: {
      create: 'New dataset',
      edit: 'Edit',
      remove: 'Delete',
    },
    profileForm: {
      createTitle: 'Create dataset',
      editTitle: 'Edit dataset',
      createInTitle: 'New dataset in “{{name}}”',

      fields: {
        parent: 'Parent',
        name: 'Name',
        description: 'Description',
      },

      errors: {
        nameRequired: 'Enter a dataset name',
        invalidParent: 'Invalid parent dataset',
        save: 'Unable to save the dataset',
      },

      removeParent: 'Remove parent',
    },

    emptyState: {
      selectFromList: 'Select a dataset from the list',
    },

    confirmations: {
      removeWithChildren:
        'Delete the “{{name}}” dataset and all its child items?',
    },

    errors: {
      listLoad: 'Unable to load datasets',
      unitRequired:
        'No organizational unit was specified for loading analytics',
      detailLoad: 'Unable to load the dataset',
      create: 'Unable to create the dataset',
      remove: 'Unable to delete the dataset',
      datasetRequired: 'No dataset selected for editing',
      update: 'Unable to update the dataset',
      valuesLoad: 'Unable to load analytics values',
      settingsApply: 'Unable to apply analytics settings',
      parametersSave: 'Unable to save analytics parameters',
      invalidParameter: 'An invalid parameter was selected',
      parameterAlreadyAdded: 'This parameter has already been added',
      parameterReplace: 'Unable to replace the parameter',
      parameterRemove: 'Unable to remove the parameter',
    },

    table: {
      time: 'Time',
      addParameter: 'Add parameter',
      parameterActions: 'Parameter actions',
      noParameters: 'No parameters added',
      noData: 'No data is available for the selected period',
    },

    parameterMenu: {
      replace: 'Replace',
      remove: 'Remove',
    },

    filters: {
      sourceLabel: 'Data source',
      period: {
        label: 'Period:',
        placeholder: 'Select period',
        from: 'From:',
        to: 'To:',
      },

      actions: {
        refresh: 'Show data',
        previous: 'Back',
        next: 'Next',
      },

      page: 'Page',

      report: {
        openSavedSettingsTitle: 'Open the saved report settings',
        configureNewTitle: 'Configure a new report',
        editSettings: 'Edit report settings',
        configure: 'Configure report',
        exportTitle: 'Generate and download PDF',
        configureFirstTitle: 'Configure the report first',
        exporting: 'Generating…',
        export: 'Export PDF',
        progress: {
          loading: 'Loading data — approximately {{percent}}%',
          building: 'Generating PDF — approximately {{percent}}%',
          ready: 'PDF ready — {{percent}}%',
        },
      },
      notifications: {
        ready: 'Report ready and download started',
        failed: 'Failed to generate the report',
      },
    },

    chart: {
      noParameters: 'No parameters added',
      noData: 'No chart data is available for the selected period',

      axes: {
        time: 'Date and time',
        value: 'Value',
      },

      toolbar: {
        title: 'Chart',
        zoom: 'Zoom to area',
        pan: 'Pan',
        reset: 'Reset zoom',
        hint: 'Drag to zoom into an area. Use the mouse wheel to zoom and double-click to reset.',
      },

      menu: {
        hide: 'Hide',
        show: 'Show',
        stepped: 'Stepped',
        linear: 'Linear',
      },
    },

    reportSettings: {
      title: 'Report settings',

      defaults: {
        datasetName: 'analytics data',
        reportTitle: 'Report: {{datasetName}}',
      },

      fields: {
        reportTitle: 'Report title',
        fileName: 'PDF file name',
        dateStart: 'Period start',
        dateFinish: 'Period end',
        displayName: 'Name in report',
      },

      validation: {
        parametersInvalid: 'The report parameters are invalid.',
        parameterRequired: 'Select at least one parameter.',
        parameterInvalid: 'The report contains an invalid parameter.',
        parameterDuplicate:
          'The same parameter cannot be added to the report more than once.',
        parameterNamesRequired: 'Enter names for all selected parameters.',
        parameterNameTooLong:
          'The parameter name must not exceed {{max}} characters.',

        reportTitleRequired: 'Enter the report title.',
        reportTitleTooLong:
          'The report title must not exceed {{max}} characters.',

        fileNameRequired: 'Enter the file name.',
        fileNameTooLong: 'The file name must not exceed {{max}} characters.',
        fileNameInvalidCharacters: 'The file name contains invalid characters.',
        fileNameInvalidEnding:
          'The file name must not end with a period or space.',
        fileNameReserved: 'This file name is reserved by the operating system.',

        dateStartInvalid: 'Enter a valid period start.',
        dateFinishInvalid: 'Enter a valid period end.',
        dateRangeInvalid: 'The period end must be later than the period start.',
      },

      errors: {
        invalidState: 'The report settings are invalid.',
        save: 'Failed to save the report settings.',
      },

      parameters: 'Report parameters',
      noParameters: 'No analytics parameters are available for the report',
      save: 'Save settings',
    },

    report: {
      defaults: {
        title: 'Analytics data report',
        datasetName: 'Untitled',
      },

      errorTitle: 'Failed to generate PDF',

      errors: {
        settingsRequired: 'Configure and save the report settings first.',
        invalidSettings: 'The report settings are invalid.',
        invalidData: 'The server returned invalid report data.',
        build: 'Failed to generate the PDF report.',
      },

      levels: {
        current: 'Recent data',
        history: 'Archive',
        longHistory: 'Long-term archive',
        unknown: 'Level {{level}}',
      },

      labels: {
        dataset: 'Dataset',
        description: 'Description',
        periodStart: 'Period start',
        periodEnd: 'Period end',
        level: 'Level',
        aggregation: 'Aggregation',
        frequency: 'Frequency',
        rowCount: 'Rows in report',
        generatedAt: 'Generated at',
        time: 'Time',
      },

      sections: {
        parameters: 'Selected parameters',
        values: 'Values',
      },

      warnings: {
        truncated:
          'The number of records reached the export limit — {{count}}. Some data may not have been included in the report. Reduce the selected period.',
      },

      empty: {
        noParameters: 'No parameters were selected for the report.',
        noData: 'No data is available for the selected period.',
      },

      footer: {
        page: 'Page {{pageNumber}} of {{totalPages}}',
      },
    },
  },

  files: {
    title: 'Files',
    tabs: {
      label: 'File storage sections',
      files: 'Files',
      gallery: 'Gallery',
    },
    views: {
      label: 'Display mode',
      list: 'List',
      tiles: 'Tiles',
      gallery: 'Gallery',
    },
    sections: {
      all: 'All files',
      images: 'Images',
    },
    actions: {
      refresh: 'Refresh',
      previous: 'Previous',
      next: 'Next',
      open: 'Open',
    },
    columns: {
      preview: 'Preview',
      name: 'Name',
      type: 'Type',
      size: 'Size',
      created: 'Uploaded',
    },
    status: {
      checkingAccess: 'Checking permissions…',
      empty: 'No files found',
    },
    errors: {
      denied: 'You do not have permission to view files',
      access: 'Failed to check permissions',
      load: 'Failed to load files',
    },
    pagination: {
      label: 'File list pages',
      page: 'Page {{page}}',
    },
    upload: {
      title: 'Upload files',
      choose: 'Choose files',
      submit: 'Upload',
      sending: 'Uploading…',
      limits: 'Images: up to {{image}}. Other files: up to {{other}}.',
      summary: 'Uploaded {{count}} of {{total}}',
      status: {
        ready: 'Ready',
        uploading: 'Uploading…',
        done: 'Uploaded',
        error: 'Error',
        unknown: 'Result unconfirmed',
      },
      errors: {
        empty: 'The file is empty',
        imageRequired: 'Only images can be uploaded to the gallery',
        read: 'Failed to read the file',
        tooLarge: 'The file exceeds the size limit',
        tooLargeWithLimit: 'The file is too large. Maximum: {{limit}}',
        denied: 'You do not have permission to upload files',
        failed: 'Failed to upload the file',
        uncertain:
          'The upload result is unconfirmed. Check the file list before uploading again.',
      },
      descriptionFiles: 'Add files to storage. You can select several at once.',
      descriptionImages:
        'Add images to the gallery. You can select several at once.',
      dropTitle: 'Drag files here',
      dropActive: 'Drop to add files',
      dropHint: 'or choose them from your device',
      addMore: 'Add more files',
      selected: 'Upload queue',
      removeFromQueue: 'Remove from queue: {{name}}',
      emptySelection: 'No files selected yet',
      readySummary: 'Ready to upload: {{count}}',
      submitCount: 'Upload ({{count}})',
      done: 'Done',
      success: 'All files uploaded',
      imageLimit: 'Maximum image size: {{image}}.',
      nameLabel: '	File name',
      nameFor: 'Upload name for {{name}}',
      invalidName: 'Enter a file name without path separators.',
    },
    details: {
      title: 'File details',
      code: 'UUID',
      download: 'Download',
      downloading: 'Downloading…',
      copy: 'Copy link',
      copied: 'Copied',
      link: 'Original file link',
      previewUnavailable: 'Preview is not yet available for this format',
      previewError: 'Failed to load the preview',
      copyError: 'Failed to copy. Copy the link from the field manually.',
      downloadError: 'Failed to download the file. Try opening the original.',
    },
    viewer: {
      open: 'Expand image',
      previous: 'Previous image',
      next: 'Next image',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      scale: 'Zoom',
      fit: 'Fit',
      actualSize: 'Actual size',
      imageArea: 'Image viewing area',
      loadError: 'Failed to load the original image',
      counter: 'Image {{index}} of {{total}}',
      help: '←/→ — images · +/− — zoom · 0 — fit · 1 — actual size · Esc — close',
    },
    filters: {
      label: 'File search and filters',
      search: 'Name',
      searchPlaceholder: 'Search by file name',
      category: 'Category',
      all: 'All categories',
      image: 'Images',
      doc: 'Documents',
      archive: 'Archives',
      apply: 'Search',
      reset: 'Reset',
      empty: 'No files match the selected filters',
      extension: 'Extension',
      allExtensions: 'All extensions',
      sort: 'Sort by',
      newest: '	Newest first',
      oldest: 'Oldest first',
      nameAsc: 'Name: A–Z',
      nameDesc: 'Name: Z–A',
    },
    remove: {
      title: 'Delete file',
      message: 'Delete “{{name}}”?',
      warning:
        'Deleting this file affects places that use it. Restoration through the interface is not available.',
      removing: 'Deleting…',
      denied: 'You do not have permission to delete this file',
      failed: 'Failed to delete the file',
      uncertain:
        'The deletion result is unconfirmed. Check the file list before trying again.',
    },
    picker: {
      imageTitle: 'Select an image',
      fileTitle: 'Select a file',
      description: 'Find the file you need and click Select.',
      noSelection: 'No file selected',
      select: 'Select',
      applying: 'Applying…',
      applyError: 'Failed to apply the selected file',
    },
  },

  dashboard: {
    title: 'Home',

    editor: {
      addWidget: 'Add widget',
      widgetSettings: 'Settings for the “{{title}}” widget',
      removeWidget: 'Remove widget',
    },

    grid: {
      label: 'Home screen widgets',
      empty: 'No widgets added',
      compactNotice: 'Moving and resizing are available on wider screens',
    },

    widgets: {
      schemeList: {
        title: 'Schemes',
        description: 'Quick access to selected schemes',
      },

      documentation: {
        title: 'Documentation',
        description: 'Quick access to documents and links',
      },

      malfunctions: {
        title: 'Malfunctions',
        description: 'Existing equipment malfunctions',
      },

      calendar: {
        title: 'Notes',
        description: 'Personal notes by date',
      },

      maintenanceCalendar: {
        title: 'Maintenance schedule',
        description: 'Calendar and upcoming maintenance tasks',
      },
    },

    maintenanceCalendar: {
      demo: 'Demo data',
      upcoming: 'Maintenance for the next 7 days',
      emptyUpcoming: 'No maintenance scheduled for the next 7 days',
      emptyDay: 'No maintenance scheduled for this day',
    },

    calendar: {
      notePlaceholder: 'Enter a note for the selected date',
      selectDate: 'Select a date',
    },

    schemeList: {
      search: 'Search schemes',
      loading: 'Loading schemes...',
      empty: 'No schemes selected',
      notFound: 'No schemes found',

      selected: {
        one: '{{count}} scheme selected',
        other: '{{count}} schemes selected',
      },

      errors: {
        load: 'Unable to load schemes',
        unitRequired:
          'No organizational unit was specified for loading schemes',
      },
    },

    malfunctionList: {
      loading: 'Loading malfunctions...',
      empty: 'No malfunctions available',
      open: 'Open malfunction “{{name}}”',

      fields: {
        level: 'Level {{level}}',
      },

      errors: {
        load: 'Unable to load malfunctions',
        unitRequired: 'No organization was specified for loading malfunctions',
      },
    },

    documentation: {
      empty: 'No documents selected',
      suggested: 'Suggested documents',
      notFound: 'No documents found',
      customLinks: 'Custom links',

      fields: {
        title: 'Title',
        url: 'Link',
      },

      actions: {
        addLink: 'Add link',
        removeLink: 'Remove link',
        removeLinkLabel: 'Remove the “{{title}}” link',
      },

      presets: {
        chelzeoSite: 'ChZEO website',
      },

      errors: {
        initialize: 'Unable to load documents',
        togglePreset: 'Unable to change the selected document',
        titleRequired: 'Enter a document title',
        urlRequired: 'Enter a document address',
        invalidUrl: 'Enter a valid HTTP or HTTPS link',
        update: 'Unable to update documentation settings',
      },
    },
  },

  about: {
    title: 'About',
    version: 'Version {{version}}',

    subscription: {
      title: 'Subscription information',
      loading: 'Loading subscription information...',
      empty: 'There are no active professional subscriptions',

      fields: {
        type: 'Type',
        expiresAt: 'Valid until',
        daysRemaining: 'Days remaining',
      },

      professionalVersion: 'Professional version',
      noData: 'No data',

      statuses: {
        active: 'Active',
        pending: 'Pending activation',
      },
    },

    releaseTitle: 'What’s new in {{version}}',

    actions: {
      retry: 'Retry',
    },

    links: {
      product: 'Product website',
      developer: 'Developer website',
    },

    errors: {
      loadSubscriptions: 'Unable to load subscription information.',
    },
  },

  release: {
    notice: {
      title: 'Update {{version}}',
      description: 'In this version:',
      doNotShowAgain: 'Do not show again for this version',
      details: 'Learn more',
    },
  },

  greeting: {
    close: 'Close welcome window',
    welcome: 'Welcome!',
    tagline: 'Smart management of energy facilities',

    description:
      'An integrated hardware and software SCADA solution for monitoring, automation, and dispatch control.',

    features: {
      remoteControl: 'Remote control and monitoring',
      automaticProtection: 'Automatic switching and protection',
      predictiveAnalytics: 'Predictive analytics and diagnostics',
      processAutomation: 'Automation of labor-intensive processes',
    },

    doNotShowAgain: 'Do not show again',
    start: 'Get started',
  },

  auth: {
    login: {
      modeLabel: 'Sign-in type',
      userMode: 'User',
      adminMode: 'Administrator',

      chooseAccountTitle: 'Select an account to sign in',
      signInTitle: 'Sign in to continue',
      otherAccount: 'Use another account',
      switchAccount: 'Switch account',

      back: 'Back',
      backToAccounts: 'Back to the account list',

      passwordPlaceholder: 'Password',
      showPassword: 'Show password',
      hidePassword: 'Hide password',

      submit: 'Sign in',
      submitting: 'Signing in...',

      validation: {
        emailRequired: 'Enter your email address',
        passwordRequired: 'Enter your password',
      },

      errors: {
        authorization: 'Authentication failed',
        alreadyAuthorized: 'The user is already signed in',
        invalidCredentials: 'Invalid username or password',
        tooManyAttempts: 'Too many sign-in attempts',
        operatorLimitReached:
          'The maximum number of operators has been reached',
        userDataMissing: 'The server did not return user data',
        adminAccessDenied: 'The user does not have administrator permissions',
      },
      messages: {
        passwordChanged: 'Password changed successfully',
        accountCreated: 'Account created successfully',
      },
    },
  },

  navigation: {
    main: {
      dashboard: 'Home',
      schemes: 'Schemes',
      equipment: 'Equipment',
      analytics: 'Analytics',
      files: 'Files',
    },

    modern: {
      editProfile: 'Edit profile',
      switchAccount: 'Switch account',
      theme: 'Theme',
      light: 'Light',
      dark: 'Dark',
    },

    drawer: {
      defaultUserName: 'User',
      profile: 'User profile',
      applicationSettings: 'Application settings',
      feedback: 'Feedback',
      about: 'About',
      logout: 'Sign out',
    },

    admin: {
      profile: 'Profile',
      sensors: 'Sensors',
      equipment: 'Equipment',
      users: 'Users',
      organizations: 'Organizations',
      securityLog: 'Security log',
      settings: 'Settings',
      defaultUserName: 'Administrator',
    },

    actions: {
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      toggleTheme: 'Toggle theme',
      logout: 'Sign out',
    },
  },

  settings: {
    applicationTitle: 'Application settings',
    timezone: 'Time zone',
    hideUpdateNotice: 'Do not show the update notice for version {{version}}',

    sections: {
      general: 'General',
      notifications: 'Sounds and notifications',
      schemeHotkeys: 'Hotkeys: Schemes',
      datasetHotkeys: 'Hotkeys: Analytics',
    },

    switches: {
      currentInterrupt:
        'Close the current conversation when the visitor leaves the site',
      dialogClear: 'Delete conversations of visitors who have left the site',
      visitorClear: 'Remove visitors who have left the site',
      hideGreeting: 'Do not show the welcome window',
      noticeSound: 'Enable sound notifications',
      messageSound: 'Incoming message sound',
      systemNotice: 'Enable system notifications',
      noticeAccept: 'Another operator accepted the conversation',
    },

    hotkeys: {
      scheme: {
        create: 'Create scheme',
        edit: 'Edit scheme',
        previous: 'Previous scheme',
        next: 'Next scheme',
        rename: 'Rename scheme',
        remove: 'Delete scheme',
      },

      dataset: {
        create: 'Create dataset',
        edit: 'Edit dataset',
        previous: 'Previous dataset',
        next: 'Next dataset',
        rename: 'Rename dataset',
        remove: 'Delete dataset',
      },
    },

    admin: {
      title: 'Settings',
      description: 'Local settings for the administrator interface',
      notifications: 'Notifications',
      enableNotifications: 'Enable notifications',
      enableSoundNotifications: 'Enable sound notifications',
    },

    timezones: {
      utc02: 'Kaliningrad Time',
      utc03: 'Moscow Time',
      utc04: 'Samara Time',
      utc05: 'Yekaterinburg Time',
      utc06: 'Omsk Time',
      utc07: 'Krasnoyarsk Time',
      utc08: 'Irkutsk Time',
      utc09: 'Yakutsk Time',
      utc10: 'Vladivostok Time',
      utc11: 'Srednekolymsk Time',
      utc12: 'Kamchatka Time',
    },

    navigation: {
      label: 'Menu style',
      expanding: 'Expanding sidebar',
      drawer: 'Slide-out menu',
      popover: 'Compact menu',
      footer: 'Menu beside profile',
    },
  },

  feedback: {
    title: 'Feedback',

    tabs: {
      ariaLabel: 'Feedback section',
      create: 'New request',
      mine: 'My requests',
    },

    form: {
      fields: {
        equipment: 'Equipment',
        reason: 'Request reason',
        subject: 'Subject',
        message: 'Message',
      },

      equipment: {
        loading: 'Loading...',
        unassigned: 'Not linked to equipment',
        empty: 'The equipment list is empty',
        defaultName: 'Equipment #{{id}}',
      },

      reasons: {
        malfunction: 'Equipment malfunction',
        maintenance: 'Maintenance',
        consultation: 'Consultation',
        other: 'Other',
      },

      sending: 'Sending...',
      submit: 'Send',
    },

    list: {
      loading: 'Loading requests...',
      empty: 'You have no requests yet',

      meta: {
        level: 'Level: {{level}}',
        equipment: 'Equipment: {{name}}',
      },

      defaults: {
        subject: 'Request #{{id}}',
        message: 'No request message provided',
        state: 'No status',
        date: 'Date not specified',
      },

      states: {
        open: 'New',
        assigned: 'Assigned',
        inProgress: 'In progress',
        pendingCustomer: 'Awaiting response',
        resolved: 'Resolved',
        closed: 'Closed',
      },
    },

    errors: {
      userRequired: 'Unable to identify the user',
      listLoad: 'Unable to load requests',
      equipmentLoad: 'Unable to load equipment',
      subjectRequired: 'Enter a request subject',
      messageRequired: 'Enter a request message',
      create: 'Unable to send the request',
      request: 'Unable to complete the request',
    },
  },

  profile: {
    title: 'User profile',
    page: {
      breadcrumbs: 'Breadcrumbs',
      admin: 'Admin panel',
      description:
        'Personal details, contact information and account security.',
    },
    tabs: {
      ariaLabel: 'Profile section',
      user: 'User',
      company: 'Organization',
    },
    result: {
      success: 'Saved',
      error: 'Error',
      unknown: 'Unable to complete the operation.',
    },
    user: {
      fields: {
        name: 'Name',
        job: 'Job title',
        email: 'Email',
        phone: 'Phone',
      },

      actions: {
        removeAvatar: 'Remove photo',
        changePassword: 'Change password',
        hidePassword: 'Hide password',
      },

      errors: {
        save: 'Unable to save the profile.',
        avatar: 'Unable to process the avatar.',
        avatarFileRequired: 'No image file was selected.',
        avatarRead: 'Unable to read the image.',
        avatarFormat: 'The image format is invalid.',
        avatarProcess: 'Unable to process the image.',
        avatarSize: 'The image dimensions are invalid.',
        avatarPrepare: 'Unable to prepare the image.',
        adminDataMissing: 'Administrator data was not found.',
      },
    },
    company: {
      fields: {
        name: 'Organization name',
        fullName: 'Full organization name',
        inn: 'INN',
        kpp: 'KPP',
        ogrn: 'OGRN',
        email: 'Email',
        phone: 'Phone',
        address: 'Correspondence address',
        contactName: 'Contact person',
        website: 'URL',
        comment: 'Comment',
      },
      errors: {
        load: 'Unable to load the organization.',
        notFound: 'The organization profile was not found.',
        nameRequired: 'Enter the organization name.',
        save: 'Unable to save the organization.',
        notPersisted:
          'The server accepted the request but did not save the changes.',
      },
    },
    password: {
      fields: {
        newPassword: 'New password',
        repeatPassword: 'Repeat password',
      },

      actions: {
        show: 'Show password',
        hide: 'Hide password',
        save: 'Save password',
      },

      errors: {
        required: 'Enter a new password.',
        mismatch: 'Passwords do not match.',
        save: 'Unable to change the password.',
      },
    },
  },

  adminOrganizations: {
    title: 'Organizations',
    total: 'Total: {{count}}',
    searchPlaceholder: 'Search',
    organization: 'Organization',

    columns: {
      inn: 'TIN',
      email: 'Email',
      phone: 'Phone',
      contact: 'Contact',
    },

    states: {
      loadingList: 'Loading organizations...',
      empty: 'No organizations found',
      loadingDetail: 'Loading organization...',
    },

    fields: {
      name: 'Name',
      fullName: 'Full name',
      inn: 'TIN',
      kpp: 'Tax registration reason code',
      ogrn: 'Primary state registration number',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      contactName: 'Contact person',
      website: 'Website',
      comment: 'Comment',
    },

    errors: {
      action: 'Unable to perform the action.',
      load: 'Unable to load organizations.',
      detailLoad: 'Unable to load the organization.',
      notFound: 'Organization not found.',
      save: 'Unable to save the organization.',
    },
  },

  adminSecurityLog: {
    title: 'Security log',
    description: 'Authentication, registration, and access recovery events',
    searchPlaceholder: 'Search',
    eventTitle: 'Event #{{id}}',

    types: {
      all: 'All',
      userAccess: 'User access',
      userSignup: 'User registration',
      passwordRecovery: 'Password recovery request',
      resetPassword: 'Password recovered',
      setPassword: 'Password set',
    },

    results: {
      all: 'All',
      100: 'Recovery successful',
      101: 'Verification code sent',
      111: 'Incorrect verification code',
      121: 'Incorrect email address',
      199: 'Unknown error',
      200: 'Authentication successful',
      401: 'The account is blocked',
      402: 'Incorrect data type',
      403: 'Incorrect API key',
      404: 'Incorrect login or password',
      405: 'Incorrect equipment UIN',
      406: 'Master equipment is not subscribed',
      407: 'Master equipment is undefined',
      408: 'Incorrect sensor ID',
      409: 'This peer is not subscribed',
      413: 'Number of attempts exceeded',
      420: 'This equipment is already subscribed',
      421: 'This equipment is blocked',
      501: 'Number of connections exceeded',
      502: 'Unknown error',
      600: 'Registration successful',
      611: 'Invalid input data format',
      699: 'Unknown error',
    },

    periods: {
      all: 'All time',
      day: 'Today',
      week: 'This week',
      month: 'This month',
      year: 'This year',
      custom: 'Custom period',
    },

    actions: {
      apply: 'Apply',
      reset: 'Reset',
      loadMore: 'Load more',
    },

    columns: {
      time: 'Time',
      type: 'Type',
      eventType: 'Event type',
      login: 'Login',
      host: 'Host',
      ipAddress: 'IP address',
      result: 'Result',
      userId: 'User ID',
    },

    states: {
      empty: 'No records found',
      loading: 'Loading...',
    },

    errors: {
      load: 'Unable to load the security log.',
    },
  },

  adminSensors: {
    title: 'Sensors',
    description: 'List of sensors and their pairing with equipment',
    searchPlaceholder: 'Search by name, MAC address, or manufacturer',
    sensor: 'Sensor',
    sensorWithId: 'Sensor #{{id}}',

    filters: {
      all: 'All',
      paired: 'Paired',
      unpaired: 'Not paired',
    },

    tabs: {
      overview: 'Overview',
      options: 'Settings',
      parameters: 'Parameters',
      events: 'Events',
      paired: 'Pairing',
    },

    fields: {
      address: 'MAC address',
      name: 'Name',
      number: 'No.',
      manufacturer: 'Manufacturer',
      firmware: 'Firmware version',
      pairing: 'Pairing',
      manufactureDate: 'Manufacture date',
      saleDate: 'Sale date',
      manufactured: 'Manufactured',
      sold: 'Sold',
    },

    status: {
      paired: 'Paired',
      unpaired: 'Not paired',
    },

    actions: {
      addSensor: 'Add sensor',
      add: 'Add',
      adding: 'Adding...',
      remove: 'Delete',
      confirmRemove: 'Delete sensor #{{id}}?',
    },

    states: {
      listLoading: 'Loading sensors...',
      listEmpty: 'No sensors found',
      detailLoading: 'Loading...',
      parametersLoading: 'Loading parameters...',
      parametersEmpty: 'No parameters found',
      eventsLoading: 'Loading events...',
      eventsEmpty: 'No events found',
      pairedLoading: 'Loading pairing...',
      pairedEmpty: 'No pairing found',
    },

    validation: {
      addressRequired: 'Enter a MAC address.',
    },

    errors: {
      action: 'Unable to perform the action.',
      load: 'Unable to load sensors.',
      detailLoad: 'Unable to load the sensor.',
      check: 'Unable to check the sensor.',
      create: 'Unable to add the sensor.',
      save: 'Unable to save the sensor.',
      remove: 'Unable to delete the sensor.',
      parametersLoad: 'Unable to load parameters.',
      eventsLoad: 'Unable to load events.',
      pairedLoad: 'Unable to load pairing.',
    },
  },

  adminUsers: {
    title: 'Users',
    total: 'Total: {{count}}',
    searchPlaceholder: 'Search',
    organizationWithId: 'Organization {{id}}',

    filters: {
      allOrganizations: 'All organizations',
      allStatuses: 'All statuses',
      active: 'Active',
      blocked: 'Blocked',
      status: 'Status',
    },

    roles: {
      superAdmin: 'Super administrator',
      admin: 'Administrator',
      user: 'User',
    },

    columns: {
      user: 'User',
      job: 'Job title',
      email: 'Email',
      phone: 'Phone',
      role: 'Role',
    },

    status: {
      blocked: 'Blocked',
    },

    states: {
      loading: 'Loading users...',
      empty: 'No users found',
    },

    modals: {
      profile: 'User profile',
      newUser: 'New user',
    },

    fields: {
      fullName: 'Full name',
      job: 'Job title',
      organization: 'Organization',
      email: 'Email',
      phone: 'Phone',
      admin: 'Administrator',
      newPassword: 'New password',
      password: 'Password',
      repeatPassword: 'Repeat password',
    },

    placeholders: {
      fullName: 'John Smith',
    },

    options: {
      organizationNotSelected: 'Not selected',
      selectOrganization: 'Select an organization',
    },

    passwordVisibility: {
      show: 'Show password',
      hide: 'Hide password',
    },

    actions: {
      add: 'Add',
      block: 'Block',
      unblock: 'Unblock',
      changePassword: 'Change password',
      create: 'Create',
      creating: 'Creating...',
    },

    validation: {
      userNotFound: 'User not found.',
      nameRequired: 'Enter the user’s full name.',
      phoneInvalid: 'Enter a valid phone number.',
      organizationRequired: 'Select an organization.',
      emailInvalid: 'Enter a valid email address.',
      newPasswordRequired: 'Enter a new password.',
      passwordRequired: 'Enter a password.',
      passwordMismatch: 'Passwords do not match.',
    },

    errors: {
      action: 'Unable to perform the action.',
      load: 'Unable to load users.',
      save: 'Unable to save the user.',
      saveNotPersisted: 'The server did not save the changes.',
      password: 'Unable to change the password.',
      passwordNotChanged: 'The password was not changed.',
      status: 'Unable to change the user status.',
      statusNotChanged: 'The server did not change the user status.',
      create: 'Unable to create the user.',
      createNotPersisted: 'The server did not create the user.',
    },
  },

  adminEquipment: {
    title: 'Equipment',
    total: 'Total: {{count}}',
    searchPlaceholder: 'Search',

    filters: {
      allActivationStates: 'All',
      activated: 'Activated',
      notActivated: 'Not activated',
      allModels: 'All models',
    },

    columns: {
      status: 'Status',
      serialNumber: 'Serial number',
      date: 'Date',
      model: 'Model',
      type: 'Type',
      name: 'Name',
      errors: 'Errors',
      actions: 'Actions',
    },

    status: {
      blocked: 'Blocked',
      activated: 'Activated',
      notActivated: 'Not activated',
    },

    actions: {
      add: 'Add',
      refresh: 'Refresh',
      back: 'Back to equipment',
      block: 'Block',
      unblock: 'Unblock',
      remove: 'Delete',
      confirmRemove: 'Delete equipment “{{name}}”?',
      create: 'Create',
      creating: 'Creating...',
      generateUin: 'Generate',
    },

    states: {
      listLoading: 'Loading equipment...',
      listEmpty: 'No equipment found',
      detailLoading: 'Loading...',
    },

    modals: {
      add: 'Add equipment',
      equipment: 'Equipment',
    },

    tabs: {
      overview: 'Overview',
      options: 'Settings',
      certificates: 'Certificates',
      events: 'Events',
      permissions: 'Permissions',
      pairing: 'Pairing',
    },

    fields: {
      serialNumber: 'Serial number',
      model: 'Model',
      modelType: 'Model type',
      manufactureDate: 'Manufacture date',
      saleDate: 'Sale date',
      portable: 'Portable',
      organization: 'Organization',
      name: 'Name',
      location: 'Location',
      description: 'Description',
      documentation: 'Documentation',
    },

    fallbacks: {
      sensor: 'Sensor {{id}}',
      user: 'User {{id}}',
      model: 'Model {{id}}',
    },

    options: {
      selectModel: 'Select a model',
    },

    certificates: {
      columns: {
        date: 'Date',
        validity: 'Validity period',
        type: 'Type',
        state: 'Status',
      },

      states: {
        loading: 'Loading certificates...',
        empty: 'No certificates found',
      },
    },

    events: {
      levels: {
        all: 'All levels',
        info: 'Information',
        warning: 'Warning',
        error: 'Error',
      },

      types: {
        all: 'All types',
        launch: 'Launch',
        start: 'Running',
        stop: 'Stop',
        error: 'Error',
        connectionLost: 'Connection lost',
        connectionEstablished: 'Connection established',
        optionsChanged: 'Settings changed',
      },

      actions: {
        apply: 'Apply',
        reset: 'Reset',
      },

      columns: {
        time: 'Time',
        level: 'Level',
        type: 'Type',
        message: 'Message',
      },

      states: {
        loading: 'Loading events...',
        empty: 'No events found',
      },
    },

    permissions: {
      allUsers: 'For everyone',
      addUsers: 'Add employees',

      actions: {
        remove: 'Remove',
      },

      states: {
        usersLoading: 'Loading...',
        loading: 'Loading permissions...',
        empty: 'No permissions assigned',
      },

      picker: {
        title: 'Add employees',
        searchPlaceholder: 'Search by name, email, or phone number',
        loading: 'Loading employees...',
        empty: 'No employees found',
      },
    },

    pairing: {
      addSensors: 'Add sensors',

      columns: {
        id: 'ID',
        macAddress: 'MAC address',
        name: 'Name',
        manufacturer: 'Manufacturer',
        firmware: 'Firmware',
      },

      actions: {
        remove: 'Remove',
      },

      states: {
        sensorsLoading: 'Loading...',
        loading: 'Loading paired sensors...',
        empty: 'No paired sensors found',
      },

      picker: {
        title: 'Add sensors',
        searchPlaceholder:
          'Search by name, MAC address, manufacturer, or firmware version',
        loading: 'Loading sensors...',
        empty: 'No available sensors found',
      },
    },

    picker: {
      selected: 'Selected: {{count}}',
      adding: 'Adding...',
    },

    errors: {
      action: 'Unable to perform the action.',
      load: 'Unable to load equipment.',
      modelsLoad: 'Unable to load models.',
      detailLoad: 'Unable to load equipment details.',
      eventsLoad: 'Unable to load events.',
      certificatesLoad: 'Unable to load certificates.',
      permissionsLoad: 'Unable to load permissions.',
      permissionRemove: 'Unable to remove the permission.',
      pairingLoad: 'Unable to load paired sensors.',
      sensorsLoad: 'Unable to load sensors.',
      pairingRemove: 'Unable to remove the pairing.',
      check: 'Unable to check the equipment.',
      create: 'Unable to create the equipment.',
      optionsSave: 'Unable to save the equipment settings.',
      statusChange: 'Unable to change the equipment status.',
      remove: 'Unable to delete the equipment.',
      permissionsAdd: 'Unable to add permissions.',
      pairingSave: 'Unable to update the pairing.',
    },

    validation: {
      organizationNotFound: 'Organization not found.',
      equipmentOrganizationNotFound:
        'The equipment organization was not found.',
      serialNumberRequired: 'Generate a UIN.',
      modelRequired: 'Select a model.',
      manufactureDateRequired: 'Specify the manufacture date.',
    },
  },

  accessRules: {
    createForm: {
      add: 'Create rule',
      title: 'New access rule',
      hint: 'Choose a feature or group and a recipient. The organization comes from the current session.',
      choose: 'Select an item',
      created:
        'Rule #{{id}} created. If it is not visible in the table, check the current filters.',
      unverified:
        'The server returned rule ID #{{id}}, but its contents could not be confirmed. Close this dialog and refresh the list. Do not save this form again.',
      unconfirmed:
        'The creation result is unknown. Close this dialog, clear the filters, refresh the full list and review it before creating another rule.',
      reviewed:
        'The full list has been refreshed. Check whether the rule exists before creating it again.',
      invalid:
        'Choose a feature or group, a role or user, a level and an integer priority from 0 to 255.',
      duplicate: 'This rule already exists. Check the rules table.',
      denied: 'You do not have permission to create rules.',
      optionsError:
        'Could not load the selected directories. Close this dialog and refresh the list.',
      ambiguousRole:
        'The selected role changed or its name is ambiguous. Refresh the list. Duplicate role names require clarification from the backend.',
      targetChanged:
        'The selected feature or group changed or was deleted. Refresh the list and select it again.',
      failed: 'Could not create the rule.',
      permissionError:
        'Could not check rule creation permission. Refresh the list.',
    },
    manage: {
      actions: 'Actions',
      edit: 'Edit',
      remove: 'Delete rule',
      editHint:
        'You can change the level and priority. The target, recipient and organization stay the same.',
      confirmRemove:
        'Delete rule #{{id}}? This may change access for a role or user.',
      saved:
        'The rule change is confirmed. Refreshing the list with the current filters.',
      removed: 'Rule deletion is confirmed. Refreshing the list.',
      conflict:
        'The rule has changed or was deleted. Refreshing the list. Open the rule again.',
      notApplied:
        'The change was not confirmed. Refreshing the list from the server.',
      unconfirmed:
        'Could not verify the operation. Close this dialog and refresh the list before making further changes.',
      reloaded: 'The list has been refreshed. Open the rule again.',
      denied: 'You do not have permission for this operation.',
      invalid: 'Choose a level and enter an integer priority from 0 to 255.',
      failed: 'Could not complete the operation.',
      permissionError:
        'Could not check edit or delete permissions. Refresh the list.',
    },
    title: 'Access rules',
    hint: 'Rules for the current session’s organization. The user filter shows only personal rules, excluding rules assigned through roles.',
    feature: 'Feature',
    role: 'Role',
    user: 'User',
    level: 'Level',
    priority: 'Priority',
    target: 'Feature / group',
    subject: 'Role / user',
    unit: 'Organization',
    unitValue: 'Organization #{{id}}',
    systemRole: 'System role',
    all: 'All',
    allow: 'Allow',
    deny: 'Deny',
    entityFallback: '#{{id}}',
    count: 'Rules found: {{count}}',
    empty: 'No rules match the selected filters.',
    denied: 'You do not have permission to view access rules.',
    loadError: 'Could not load access rules. Try refreshing the list.',
    directoriesLoading: 'Loading feature, group, role and user names…',
    directoryError:
      'Some directories are unavailable. Entries without names are shown by ID.',
    types: {
      feature: 'Feature',
      group: 'Feature group',
      role: 'Role',
      user: 'User',
    },
  },

  accessPlayground: {
    title: 'Permission playground',
    hint: 'Checks use the current session’s organization. The server evaluates roles, personal rules and priorities.',
    mode: 'Whose permissions to check',
    self: 'My permissions',
    other: 'Selected user',
    check: 'Check',
    reloadPermission: 'Refresh check permission',
    allowed: 'Allowed',
    denied: 'Denied',
    permissionError:
      'Could not check access to this tool. Refresh check permission.',
    noPermission: 'You do not have permission for this type of check.',
    optionsError:
      'Could not load the required directories. Refresh the list above the table.',
    requestDenied:
      'The server denied the check request itself. This is not the selected feature’s permission result.',
    requestError: 'Could not perform the check. Try again.',
    reasons: {
      allow: 'An allow rule matched',
      deny: 'A deny rule matched',
      default: 'Default decision',
    },
    sources: {
      role: 'Role',
      user: 'Personal user rule',
    },
    fields: {
      reason: 'Reason',
      priority: 'Priority',
      ruleId: 'Matched rule ID',
      source: 'Source',
      subject: 'Role or user ID',
    },
  },

  accessFeatureGroupEdit: {
    button: 'Group members',
    title: 'Feature group members',
    hint: 'Select the features that should belong to this group. Clearing a checkbox only removes the group membership. Reloading discards unsaved selections.',
    addDenied: 'You cannot add features to this group.',
    removeDenied: 'You cannot remove features from this group.',
    optionsError:
      'Could not load all features or check permissions. Some choices may be unavailable.',
    changes: 'Add: {{add}}. Remove: {{remove}}.',
    saved: 'Group members saved.',
    partial:
      'Some changes were not applied. Review the remaining selection and save again to retry.',
    unconfirmed:
      'Could not verify the saved members. Click “Reload members” to load the current members before making further changes.',
    denied: 'The server denied this operation. Check your permissions.',
    failed: 'Could not update group members.',
    reload: 'Reload members',
  },

  accessFeatureGroupForm: {
    create: 'Create group',
    title: 'Create action group',
    hint: 'The machine name must be unique. It cannot be changed after creation.',
    actions: 'Group actions',
    actionsHint:
      'Select actions from the complete directory. You can create an empty group.',
    clear: 'Clear action selection',
    selected: 'Selected actions: {{count}}',
    permissionError: 'Unable to check group creation permission.',
    created: 'Group created. Lists are refreshing with the current filters.',
    invalid: 'Check the form data.',
    rejected:
      'The server did not create the group. The machine name may already be in use.',
    denied: 'You cannot create groups.',
    exists: 'A group with this machine name already exists.',
    unconfirmed:
      'Unable to confirm group creation. Close the dialog, refresh the list and check for the group before retrying.',
    failed: 'Unable to create the group.',
    addDenied: 'You cannot add actions. You can create an empty group.',
    optionsError:
      'The action directory is unavailable. You can create an empty group or clear the action selection.',
    nameRequired: 'Enter a group machine name.',
    nameLength: 'The machine name must not exceed 255 characters.',
    fullNameLength: 'The title must not exceed 255 characters.',
    result:
      'Group created, ID: {{id}}. Confirmed actions: {{confirmed}} of {{total}}.',
    assigning: 'Adding selected actions…',
    partial:
      'The group already exists. Some links are unconfirmed. Retry only adds the remaining actions.',
    retry: 'Retry adding actions',
    resume: 'View group creation result',
  },

  accessFeatureEdit: {
    edit: 'Edit',
    actions: 'Actions',
    open: 'Edit action “{{name}}”',
    title: 'Edit action',
    nameHint:
      'The machine name cannot be changed. You can edit the title and description.',
    saved: 'Changes saved. The list is refreshing with the current filters.',
    conflict:
      'The action has changed on the server. The list is refreshing; reopen the form after loading.',
    notApplied: 'Changes were not confirmed. Loading the actual server data.',
    unconfirmed:
      'Unable to confirm the save result. Close the dialog and refresh the list before retrying.',
    denied: 'Insufficient permissions to edit the action.',
    notFound: 'The action no longer exists on the server.',
    failed: 'Unable to edit the action.',
    permissionError: 'Unable to check action editing permission.',
  },

  accessFeatureForm: {
    groups: {
      title: 'Action groups',
      hint: 'Select multiple groups or create the action without a group.',
      search: 'Search groups',
      clear: 'Clear group selection',
      selected: 'Selected groups: {{count}}',
      empty: 'No matching groups found.',
      loadError:
        'Unable to load groups or check assignment permission. You can create the action without groups.',
      denied:
        'You cannot assign actions to groups. You can create the action without groups.',
      unavailable:
        'The selected groups are unavailable. Refresh the group list or clear the selection.',
      result:
        'Action created, ID: {{id}}. Confirmed assignments: {{confirmed}} of {{total}}.',
      assigning: 'Assigning the action to the selected groups…',
      partial:
        'Some assignments are unconfirmed. The action already exists. Retry only assigns it to the remaining groups.',
      retry: 'Retry assignments',
      resume: 'View assignment result',
    },
    create: 'Create action',
    title: 'Create action',
    nameHint:
      'The machine name must be unique. It cannot be changed after creation.',
    created: 'Action created. The list is refreshing with the current filters.',
    permissionError: 'Unable to check action creation permission.',
    invalid: 'The server rejected the form data. Check the entered values.',
    rejected:
      'The server did not create the action. The machine name may already be in use.',
    denied: 'Insufficient permissions to create an action.',
    exists: 'An action with this machine name already exists.',
    unconfirmed:
      'Unable to confirm creation. Close this dialog, refresh the list and check for the action before trying again.',
    failed: 'Unable to create the action.',
    validation: {
      nameRequired: 'Enter a machine name.',
      nameLength: 'The machine name must not exceed 255 characters.',
      fullNameLength: 'The title must not exceed 255 characters.',
    },
  },

  accessFeatureSelect: {
    loading: 'Loading group memberships. The flat action list is available.',
    fallback:
      'Unable to load groups. The flat action list is available. Close and reopen the form to retry.',
  },

  accessFeatures: {
    grouping: {
      toggle: 'Group by action groups',
      ungrouped: 'No group',
      count: 'Actions: {{count}}',
      hint: 'An action can belong to multiple groups. The overall count includes unique actions.',
      loadError:
        'Unable to load all group memberships. Refresh the list or turn off grouping.',
    },
    group: 'Action group',
    allGroups: 'All groups',
    reset: 'Reset',
    groupsLoadError:
      'Unable to load action groups. Click “Refresh list” to retry.',
    groupUnavailable: 'The selected group is unavailable. Reset the filters.',
    title: 'System actions',
    search: 'Search by title or machine name',
    find: 'Search',
    refresh: 'Refresh list',
    empty: 'No actions found',
    count: 'Found: {{count}}',
    name: 'Machine name',
    fullName: 'Title',
    description: 'Description',
    errors: {
      denied: 'You do not have permission to view system actions',
      load: 'Unable to load system actions',
    },
  },

  accessUserRoles: {
    title: 'Access roles',
    choose: 'Choose roles',
    selected: 'Selected: {{count}}',
    none: 'No roles assigned',
    empty: 'No roles available',
    apply: 'Apply roles',
    refresh: 'Refresh roles',
    saved: 'Roles saved',
    self: 'You can only view your own roles.',
    scope:
      'Role changes are available for users in the current session organization.',
    readOnly: 'You do not have permission to change assignments.',
    saveOrganization: 'Save the organization change first.',
    chooseOrganization: 'Select an organization first.',
    onCreate: 'Selected roles will be assigned to the new user.',
    createdWithRoleError:
      'The user was created, but not all selected roles were assigned. Check the assignments in the opened user card.',
    createdWithoutId:
      'The server did not return the new user ID. Check the user list before trying again.',

    errors: {
      load: 'Unable to load roles.',
      denied: 'Insufficient permissions to manage roles.',
      invalidUser: 'Invalid user ID.',
      partial:
        'Not all changes were applied. The actual server roles are shown.',
      refreshRequired:
        'Unable to confirm the save result. Click “Refresh roles”.',
    },
  },

  accessRoleRules: {
    title: 'Role rules',
    refresh: 'Refresh rules',
    hint: 'Rules for this role in the current session organization. A user’s effective access also depends on their other roles and personal rules.',
    empty: 'No rules are defined for this role in the current organization.',
    action: 'Action / action group',
    level: 'Rule',
    priority: 'Priority',
    allow: 'Allow',
    deny: 'Deny',
    group: 'Action group #{{id}}',
    unknownAction: 'Action #{{id}}',
    denied: 'Insufficient permissions to load rules or the action catalog.',
    loadError: 'Unable to load role rules.',
    manage: {
      actions: 'Actions',
      edit: 'Edit',
      remove: 'Delete rule',
      confirmRemove:
        'Delete rule #{{id}}? This may change access for users with this role.',
      saved: 'The server confirmed the rule changes.',
      removed: 'The server confirmed the rule deletion.',
      conflict:
        'The rule has changed or was deleted. Current data is shown. Reopen the editor.',
      notApplied:
        'The changes were not confirmed. Actual server rules are shown.',
      unconfirmed:
        'Unable to verify the result. Close this dialog and click “Refresh rules” before retrying.',
      denied: 'Insufficient permissions for this operation.',
      failed: 'Unable to perform the rule operation.',
      permissionError:
        'Unable to check edit or delete permissions. Refresh the rules.',
    },
    createForm: {
      add: 'Add rule',
      choose: 'Select an action',
      denied: 'You do not have permission to create rules.',
      permissionError:
        'Unable to check permission to create rules. Refresh the settings tab.',
      saveError: 'Unable to create the rule.',
      ambiguousRole:
        'The role name is ambiguous or the role has changed. The API creates rules by role name, not ID. Ask the backend team how to select the role.',
      unconfirmed:
        'The creation result is unconfirmed. Click “Refresh rules” and check the table before adding the rule again.',
    },
  },

  accessRoleSetup: {
    title: 'Role permissions',
    hint: 'Choose direct action rules. “Not set” creates no rule. New rules have priority 0; change it later in role settings.',
    search: 'Search actions',
    selected: 'Selected rules: {{count}}',
    none: 'Not set',
    clear: 'Clear selection',
    empty: 'No actions found.',
    denied:
      'You cannot create rules. You can create the role without permissions.',
    loadError:
      'Unable to load actions or check rule creation permission. Retry or create the role without rules.',
    reload: 'Retry loading',
    partial:
      'Role created. Confirmed rules: {{count}} of {{total}}. Check the remaining rules in role settings.',
    unverified:
      'Role created, but saved rules could not be verified. Open the role and go to Settings.',
    open: 'Open role',
    ambiguous:
      'A role with permissions needs a unique name among available roles: the API creates rules by name, not ID.',
    unconfirmed:
      'The server did not confirm role creation. Close this form and check the list before retrying.',
    unavailable:
      'Selected actions or rule creation permission are unavailable. Reload the permissions.',
  },

  accessRoleUsers: {
    title: 'Role users',
    refresh: 'Refresh list',
    search: 'Search users',
    searchPlaceholder: 'Name, email or ID',
    name: 'Name',
    email: 'Email',
    count: 'Showing {{shown}} of {{total}}',
    empty: 'This role has not been assigned to any users.',
    notFound: 'No users match your search.',
    denied: 'Insufficient permissions to view role users.',
    loadError: 'Unable to load role users. Try refreshing the list.',
    directoryError:
      'Unable to load user names. Assignment IDs are shown. Try refreshing the list.',
    fallbackName: 'User #{{id}}',
    detailsUnavailable: 'User details are unavailable in the directory.',
  },

  accessRoleRemove: {
    remove: 'Delete role',
    removing: 'Deleting…',
    title: 'Delete role',
    confirm: 'Delete role “{{name}}”?',
    consequences:
      'All rules for this role and its group links will be deleted. The role will be removed from all users. The users themselves will remain.',
    denied: 'Insufficient permissions to delete the role.',
    failed: 'Unable to delete the role.',
    notRemoved:
      'The role still exists on the server. Deletion was not confirmed.',
    conflict:
      'The role has changed. Current information is shown. Review it and reopen the confirmation.',
    unconfirmed:
      'Unable to confirm deletion. Close this dialog and refresh the role before retrying.',
    permissionError: 'Unable to check deletion permission. Refresh the role.',
  },

  accessRoleEdit: {
    edit: 'Edit',
    title: 'Edit role',
    saved: 'The server confirmed the role changes.',
    conflict: 'The role has changed. Current data is shown. Reopen the editor.',
    notApplied: 'The changes were not confirmed. Actual role data is shown.',
    denied: 'Insufficient permissions to edit the role.',
    failed: 'Unable to update the role.',
    unconfirmed:
      'Unable to verify the result. Close this dialog and refresh the role before retrying.',
    permissionError: 'Unable to check editing permission. Refresh the role.',
  },

  accessRoles: {
    grouping: {
      system: 'System roles',
      count: 'Roles: {{count}}',
    },
    tabs: {
      label: 'Role management sections',
      roles: 'Role list',
    },
    breadcrumbs: 'Breadcrumbs',
    pageTitle: 'Role',
    title: 'Roles',
    search: 'Search by name',
    find: 'Search',
    refresh: 'Refresh list',
    empty: 'No roles found',
    name: 'Name',
    description: 'Description',
    scope: 'Scope',
    system: 'System role',
    tenant: 'Organization #{{unit}}',
    create: 'Create role',
    form: {
      createTitle: 'New role',
      validation: {
        nameRequired: 'Enter a role name',
        nameTooLong: 'The name must not exceed 255 characters',
      },
      errors: {
        denied: 'You do not have permission to create roles',
        save: 'Unable to create the role',
      },
    },
    details: {
      title: 'Role “{{name}}”',
      open: 'Open role “{{name}}”',
      back: '← Back to roles',
      refresh: 'Refresh',
      tabsLabel: 'Role sections',
      information: 'Information',
      settings: 'Settings',

      preview: {
        title: 'Scheme permissions',
        hint: 'Interface preview. The switches do not reflect the current role permissions, do not change access, and reset when you leave this page.',
        view: 'View scheme list',
        create: 'Create schemes',
        update: 'Edit schemes',
        remove: 'Delete schemes',
      },

      errors: {
        invalidId: 'Invalid role ID',
        notFound: 'Role not found',
        load: 'Unable to load role',
      },
    },
  },
}
