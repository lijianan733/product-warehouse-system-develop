Ext.define('Ext.ux.toolbar.Standard', {
    extend: 'Ext.toolbar.Toolbar',
    alias: 'widget.uxstandardtoolbar',
    height: 37,
    width: 1000,
    buttonText: {
        read: 'Search',
        clear: 'Clear',
        create: 'New',
        destroy: 'Delete',
        download: 'Export',
        'import': 'Import',
        config: 'Config',
        help: 'Help',
        message: 'message'
    },

    defaults: {
        width: 70,
        height: 24
    },
    constructor: function (config) {
        var me = this;
        initResource(me.buttonText);
        config = config || {};
        config.btnRead = config.btnRead || {};
        config.btnClear = config.btnClear || {};
        config.btnCreate = config.btnCreate || {};
        config.btnDelete = config.btnDelete || {};
        config.btnExport = config.btnExport || {};
        config.btnImport = config.btnImport || {};
        config.btnConfig = config.btnConfig || {};
        config.btnHelp = config.btnHelp || {};
        config.msgDisplay = config.msgDisplay || {};


        //disabled button
        var disabledButtons = config.disabledButtons || [];

        //hidden button
        var hiddenButtons = config.hiddenButtons || [];

        Ext.applyIf(config.btnRead, {
            itemId: 'btnRead',
            text: me.buttonText.read,
            iconCls: 'icon_query',
            disabled: Ext.Array.contains(disabledButtons, 'read'),
            hidden: Ext.Array.contains(hiddenButtons, 'read')
        });
        Ext.applyIf(config.btnClear, {
            itemId: 'btnClear',
            text: me.buttonText.clear,
            iconCls: 'icon_clear',
            disabled: Ext.Array.contains(disabledButtons, 'clear'),
            hidden: Ext.Array.contains(hiddenButtons, 'clear')
        });
        Ext.applyIf(config.btnCreate, {
            itemId: 'btnCreate',
            text: me.buttonText.create,
            iconCls: 'icon_create',
            disabled: Ext.Array.contains(disabledButtons, 'create'),
            hidden: Ext.Array.contains(hiddenButtons, 'create')
        });
        Ext.applyIf(config.btnDelete, {
            itemId: 'btnDelete',
            text: me.buttonText.destroy,
            iconCls: 'icon_delete',
            disabled: Ext.Array.contains(disabledButtons, 'delete'),
            hidden: Ext.Array.contains(hiddenButtons, 'delete')
        });
        Ext.applyIf(config.btnExport, {
            itemId: 'btnExport',
            text: me.buttonText.download,
            iconCls: 'icon_import',
            disabled: Ext.Array.contains(disabledButtons, 'export'),
            hidden: Ext.Array.contains(hiddenButtons, 'export')
        });
        Ext.applyIf(config.btnImport, {
            itemId: 'btnImport',
            text: me.buttonText['import'],
            iconCls: 'icon_export',
            disabled: Ext.Array.contains(disabledButtons, 'import'),
            hidden: Ext.Array.contains(hiddenButtons, 'import')
        });
        Ext.applyIf(config.btnConfig, {
            itemId: 'btnConfig',
            text: me.buttonText.config,
            iconCls: 'icon_config',
            disabled: Ext.Array.contains(disabledButtons, 'config'),
            hidden: Ext.Array.contains(hiddenButtons, 'config')
        });
        Ext.applyIf(config.btnHelp, {
            itemId: 'btnHelp',
            text: me.buttonText.help,
            iconCls: 'icon_help',
            disabled: Ext.Array.contains(disabledButtons, 'help'),
            hidden: Ext.Array.contains(hiddenButtons, 'help')

        });
        //配置额外的提示信息
        Ext.applyIf(config.msgDisplay, {
            itemId: 'msgDisplay',
            xtype: 'displayfield',
            flex: 1,
            fieldStyle: {
                color: 'red'
            },
            listeners: {
                afterrender: function (displayField) {
                    if (Ext.isEmpty(displayField.value)) {
                        displayField.hide();
                    }
                }
            },
            hidden: Ext.Array.contains(hiddenButtons, 'message'),

        });
        me.callParent([config]);
    },
    initComponent: function (config) {
        var me = this;


        me.items = [me.btnRead, me.btnClear, me.btnCreate, me.btnDelete, me.btnExport, me.btnImport, me.btnConfig, me.btnHelp, me.msgDisplay];
        me.callParent(arguments);

        me.buttonCreate = me.getComponent('btnCreate');
        me.buttonDelete = me.getComponent('btnDelete');
        me.buttonExport = me.getComponent('btnExport');
        me.buttonImport = me.getComponent('btnImport');
        me.buttonHelp = me.getComponent('btnHelp');
        me.msgDisplay = me.getComponent('msgDisplay');

    }
});