Ext.Loader.syncRequire([
    'CGP.common.commoncomp.MultiLanguageButton'
])
Ext.define('Ext.ux.toolbar.Edit', {
    extend: 'Ext.toolbar.Toolbar',
    alias: 'widget.uxedittoolbar',
    buttonText: {
        create: 'New',
        copy: 'Copy',
        save: '<font color="red">Save</font>',
        reset: 'Reset',
        grid: 'Grid',
        config: 'Config',
        help: 'Help',
        multiLanguage: 'multilanguage',
        message: 'message'
    },
    disabledButtons: null,//['create','copy','reset','save','grid','config','help']
    hiddenButtons: null,
    autoAction: true,
    constructor: function (config) {
        var me = this;
        initResource(me.buttonText);
        config = config || {};
        var disabledButtons = config.disabledButtons || [];
        var hiddenButtons = config.hiddenButtons || [];
        config.btnCreate = config.btnCreate || {};
        config.btnCopy = config.btnCopy || {};
        config.sepEdit = config.sepEdit || {};
        config.btnSave = config.btnSave || {};
        config.btnReset = config.btnReset || {};
        config.sepData = config.sepData || {};
        config.btnGrid = config.btnGrid || {};
        config.btnConfig = config.btnConfig || {};
        config.btnHelp = config.btnHelp || {};
        config.msgDisplay = config.msgDisplay || {};
        config.btnMultiLanguage = config.btnMultiLanguage || {};
        Ext.applyIf(config.btnCreate, {
            itemId: 'btnCreate',
            text: me.buttonText.create,
            iconCls: 'icon_create',
            disabled: Ext.Array.contains(disabledButtons, 'create'),
            hidden: Ext.Array.contains(hiddenButtons, 'create')
        });
        Ext.applyIf(config.btnCopy, {
            itemId: 'btnCopy',
            text: me.buttonText.copy,
            iconCls: 'icon_copy',
            disabled: Ext.Array.contains(disabledButtons, 'copy'),
            hidden: Ext.Array.contains(hiddenButtons, 'copy')
        });
        Ext.apply(config.sepEdit, {
            itemId: 'sepEdit',
            xtype: 'tbseparator'
        });
        Ext.applyIf(config.btnSave, {
            itemId: 'btnSave',
            text: me.buttonText.save,
            iconCls: 'icon_save',
            disabled: Ext.Array.contains(disabledButtons, 'save'),
            hidden: Ext.Array.contains(hiddenButtons, 'save')
        });
        Ext.applyIf(config.btnReset, {
            itemId: 'btnReset',
            text: me.buttonText.reset,
            iconCls: 'icon_reset',
            disabled: Ext.Array.contains(disabledButtons, 'reset'),
            hidden: Ext.Array.contains(hiddenButtons, 'reset')
        });
        Ext.apply(config.sepData, {
            itemId: 'sepData',
            xtype: 'tbseparator'
        });
        Ext.applyIf(config.btnGrid, {
            itemId: 'btnGrid',
            text: me.buttonText.grid,
            iconCls: 'icon_grid',
            disabled: Ext.Array.contains(disabledButtons, 'grid'),
            hidden: Ext.Array.contains(hiddenButtons, 'grid')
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

        /**
         *  配置多语言的入口
         *  这个按钮由是否需要多语言配置控制
         *  包含该组件，且实现多语言功能的组件实现getRecordIdAndClazz方法,传入clazz，recordId
         */
        Ext.applyIf(config.btnMultiLanguage, {
            xtype: 'multilanguage_button',
            itemId: 'btnMultiLanguage',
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
            }
        });
        me.callParent([config]);
    },
    initComponent: function () {
        var me = this;
        me.callParent(arguments);
        me.suspendLayouts();
        me.add(
            me.btnCreate, me.btnCopy, me.sepEdit,
            me.btnSave, me.btnReset, me.sepData,
            me.btnGrid, me.btnConfig, me.btnHelp,
            me.btnMultiLanguage, me.msgDisplay
        );
        me.resumeLayouts(true);
        me.buttonCreate = me.getComponent('btnCreate');
        me.buttonCopy = me.getComponent('btnCopy');
        me.buttonSave = me.getComponent('btnSave');
        me.buttonReset = me.getComponent('btnReset');
        me.buttonGrid = me.getComponent('btnGrid');
        me.buttonConfig = me.getComponent('btnConfig');
        me.buttonHelp = me.getComponent('btnHelp');
        me.msgDisplay = me.getComponent('msgDisplay');
        me.btnMultiLanguage = me.getComponent('btnMultiLanguage');

        //点击新建和copy后的事件监听
        function f() {
            me.buttonCreate.disable();
            me.buttonCopy.disable();
        };
        if (me.autoAction == true) {
            me.buttonCreate.on('click', f);
            me.buttonCopy.on('click', f);
        }
    }

});