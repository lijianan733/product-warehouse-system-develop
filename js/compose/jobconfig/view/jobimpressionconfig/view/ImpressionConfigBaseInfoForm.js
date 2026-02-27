/**
 * Created by nan on 2020/7/10.
 *
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionConfigBaseInfoForm", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    isValidForItems: true,
    alias: 'widget.impressionconfigbaseinfoform',
    defaults: {
        width: 400,
        allowBlank: false,
        padding: '10 30 5 30'
    },
    tbar: [{
        xtype: 'button',
        text: i18n.getKey('save'),
        iconCls: 'icon_save',
        handler: function (btn) {
            var toolbar = btn.ownerCt;
            var form = toolbar.ownerCt;
            var tab = form.ownerCt;
            if (tab.isValid()) {
                var data = tab.getValue();
                var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
                controller.saveJobImpressionConfig(tab, data);
            }
        }
    }],
    initComponent: function () {
        var me = this;
        me.items = [
            {
                name: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name'
            },
            {
                name: 'clazz',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('clazz'),
                itemId: 'clazz',
                hidden: true,
                value: 'com.qpp.impression.domain.impression.JobImpressionConfig'
            },
            {
                name: 'jobConfigId',
                xtype: 'textfield',
                hidden: true,
                fieldLabel: i18n.getKey('jobConfigId'),
                itemId: 'jobConfigId',
                value: JSGetQueryString('jobConfigId')
            },
            {
                name: 'selectionMode',
                xtype: 'combo',
                editable: false,
                fieldLabel: i18n.getKey('出版数量模式'),
                itemId: 'selectionMode',
                valueField: 'value',
                displayField: 'display',
                value: 'SINGLE',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'value', 'display'
                    ],
                    data: [
                        {
                            value: 'SINGLE',
                            display: '多选一'
                        },
                        {
                            value: 'MULTI',
                            display: '全选'
                        }
                    ]
                }),
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var form = combo.ownerCt;
                        var tab = form.ownerCt;
                        tab.selectionMode = newValue;
                        var templateConfigForm = tab.getComponent('templateConfigForm');
                        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
                        controller.showSelectExpression(templateConfigForm, newValue);
                    }
                }
            },
            {
                xtype: 'combo',
                name: 'targetFormat',
                editable: false,
                fieldLabel: i18n.getKey('出版文件类型'),
                itemId: 'targetFormat',
                valueField: 'value',
                displayField: 'display',
                value: 'PDF',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'value', 'display'
                    ],
                    data: [
                        {
                            value: 'PDF',
                            display: 'PDF'
                        },
                        {
                            value: 'SVG',
                            display: 'SVG'
                        },
                        {
                            value: 'AI',
                            display: 'AI'
                        }
                    ]
                })
            },
            {
                xtype: 'expressionfield',
                name: 'impressionSelectExpression',
                fieldLabel: i18n.getKey('选版表达式'),
                defaultResultType: 'Boolean',
                uxTextareaContextData: {},
                itemId: 'impressionSelectExpression',
                allowBlank: false,
                hidden: true,
                disabled: true,
                defaultClazz: 'com.qpp.cgp.expression.Expression',
                expressionConfig: {
                    emptyText: '例如：function expression(args) { return args.context.batchId == 1 }'
                }
            },
            //默认值是SHEET_TOTAL，以前旧数据没有该字段的时候，赋值为DEFAULT
            {
                xtype: 'combo',
                name: 'sheetCountType',
                itemId: 'sheetCountType',
                fieldLabel: i18n.getKey('sheet合页类型'),
                valueField: 'value',
                displayField: 'display',
                value: 'SHEET_TOTAL',
                allowBlank: false,
                editable: false,
                tipInfo: 'DEFAULT:按照大版模版的类型进行合页\n' +
                    'SHEET_TOTAL:按照sheet数量的进行合页',
                store: {
                    xtype: 'store',
                    fields: ['value', 'display', 'title'],
                    data: [{
                        value: 'SHEET_TOTAL',
                        title: 'SHEET_TOTAL',
                        display: 'SHEET_TOTAL'
                    }, {
                        value: 'DEFAULT',
                        title: 'DEFAULT',
                        display: 'DEFAULT'
                    }]
                }
            }
        ];
        me.callParent();
    }
})
