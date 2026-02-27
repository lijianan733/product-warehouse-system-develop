/**
 * Created by admin on 2020/7/11.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.BatchPlaceHolder", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: ['CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.LayoutExpression'],
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        msgTarget: 'side'
    },
    autoScroll: true,
    scroll: 'vertical',
    border: false,
    padding: '20',
    data: null,
    additionItems: null,

    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'composingelements',
                name: 'contentTypeId',
                fieldLabel: i18n.getKey('contentTypeId'),
                itemId: 'contentTypeId',
                displayField: 'name',
                valueField: '_id',
                multiSelect: false,
                allowBlank: false,
                editable: false
            },
            {
                xtype: 'combo',
                itemId: 'tryRotate',
                name: 'tryRotate',
                fieldLabel: i18n.getKey('tryRotate'),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'NONE',
                allowBlank: false,
                editable: false,
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": 'NONE', "displayName": i18n.getKey('noRotate')},
                        {"value": 'LEFT_HORIZONTAL_ROTATE', "displayName": i18n.getKey('leftRotate')},
                        {"value": 'RIGHT_HORIZONTAL_ROTATE', "displayName": i18n.getKey('rightRotate')}
                    ]
                })
            },
            {
                xtype: 'expcombo',
                itemId: 'sortOrderExpression',
                name: 'sortOrderExpression',
                fieldLabel: i18n.getKey('sortOrderExpression')
            },
            {
                xtype: 'expcombo',
                itemId: 'contentSortOrderExpression',
                name: 'contentSortOrderExpression',
                fieldLabel: i18n.getKey('contentElNO') + i18n.getKey('expression')
            },
            {
                xtype: 'combo',
                itemId: 'coordinateMode',
                name: 'coordinateMode',
                fieldLabel: i18n.getKey('coordinateMode'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "svg", "displayName": i18n.getKey('svg')},
                        {"value": "pdf", "displayName": i18n.getKey('pdf')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'svg',
                allowBlank: false,
                editable: false,
                listeners: {
                    change: function (comp, newValue, oldValue) {
                        var positionInitialized = comp.ownerCt.getComponent('positionInitialized');
                        if (newValue == 'pdf') {
                            positionInitialized.setValue(true);
                        } else {
                            positionInitialized.setValue(false);
                        }
                    }
                }
            },
            {
                xtype: 'combo',
                itemId: 'positionInitialized',
                name: 'positionInitialized',
                fieldLabel: i18n.getKey('positionInitialized'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": true, "displayName": i18n.getKey('true')},
                        {"value": false, "displayName": i18n.getKey('false')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: false,
                allowBlank: false,
                editable: false,
                listeners: {
                    change: function (el, newValue, oldValue) {
                        var parentComp = el.ownerCt;
                        var rotate = parentComp.getComponent('rotate');
                        var rotateExp = parentComp.getComponent('rotateCalculateExpression');
                        // var elementPrefix=parentComp.getComponent('elementPrefix');
                        if (newValue === true) {
                            rotate.enable();
                            rotate.show();
                            rotateExp.enable();
                            rotateExp.show();
                            // elementPrefix.hide();
                            // elementPrefix.disable();
                        } else {
                            rotate.hide();
                            rotate.disable();
                            rotateExp.hide();
                            rotateExp.disable();
                        }
                    }
                }
            },
            {
                xtype: 'combo',
                itemId: 'isOverridePage',
                name: 'isOverridePage',
                fieldLabel: i18n.getKey('impressionContentTop'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": true, "displayName": i18n.getKey('true')},
                        {"value": false, "displayName": i18n.getKey('false')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: false,
                allowBlank: false,
                editable: false
            },
            {
                xtype: 'combo',
                itemId: 'isCutPage',
                name: 'isCutPage',
                fieldLabel: i18n.getKey('isCutPage'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": true, "displayName": i18n.getKey('true')},
                        {"value": false, "displayName": i18n.getKey('false')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: true,
                editable: false
            },
            // {
            //     xtype: 'textfield',
            //     name: 'elementPrefix',
            //     fieldLabel: i18n.getKey('template')+i18n.getKey('element'),
            //     itemId: 'elementPrefix',
            //     allowBlank: false
            // },
            {
                xtype: 'expcombo',
                itemId: 'rotateCalculateExpression',
                name: 'rotateCalculateExpression',
                fieldLabel: i18n.getKey('rotateExpression'),
                hidden: true,
                disabled: true,
                value: null,
                haveReset: true,
                expressions: {
                    evenElement90: "function expression(context){var col=context.context.col;var row=context.context.row;var maxCol=context.context.maxCol;var maxRow=context.context.maxRow;return ((row-1)*maxCol+col)%2==0?90:0;}",
                    oddRow90: "function expression(context){var col=context.context.col;var row=context.context.row;var maxCol=context.context.maxCol;var maxRow=context.context.maxRow;return (row)%2==1?90:0;}",
                    oddRow180: "function expression(context){var col=context.context.col;var row=context.context.row;var maxCol=context.context.maxCol;var maxRow=context.context.maxRow;return (row)%2==1?180:0;}",
                    custom: "function expression(context){var col=context.context.col;var row=context.context.row;var maxCol=context.context.maxCol;var maxRow=context.context.maxRow;return (row)%2==1?90:0;}"
                }
            },
            {
                xtype: 'numberfield',
                name: 'rotate',
                fieldLabel: i18n.getKey('rotate'),
                itemId: 'rotate',
                value: 0,
                hidden: true,
                disabled: true,
                allowBlank: false
            },
            {
                xtype: 'textfield',
                name: 'placeHolderItemSelector',
                fieldLabel: i18n.getKey('placeHolderItemSelector'),
                itemId: 'placeHolderItemSelector',
                emptyText: 'CSS选择器如:rect.st12',
                allowBlank: false,
                value: '#rect>rect'
            },
            {
                xtype: 'textarea',
                id: 'svgContent',
                name: 'svgContent',
                fieldLabel: i18n.getKey('svgContent'),
                itemId: 'svgContent',
                emptyText: 'svg文档代码',
                allowBlank: false
            },
            {
                border: 0,
                margin: '0 0 0 100',
                html: '<div align="center" ><input type="file" name="svgfile" id="svgfile" accept=".svg,.SVG" onchange="uploadChange()"/></div>'
            }
        ];
        if (me.additionItems) {
            me.items = Ext.merge(me.items, me.additionItems);
        }
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.data)) {
                comp.setValue(comp.data);
            }
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.rendered == true) {
            me.items.items.forEach(function (item) {
                if (!item.hidden && !item.isValid()) {
                    isValid = false;
                }
            });
        }
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.name == 'contentType') {
                item.setSubmitValue(data[item.name], ',');
            } else {
                item.setValue(data[item.name]);
            }
        })
    },
    getValue: function () {
        var me = this, data = {};
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            if (item.name == 'contentTypeId') {
                data[item.name] = Ext.Number.from(item.getSubmitValue().toString(), 0);
                var valueObj = item.getValue();
                if (valueObj) {
                    data['contentType'] = item.getSubmitValue().toString();
                    data['contentName'] = valueObj[Object.keys(valueObj)[0]].name;
                    data['isSignature'] = valueObj[Object.keys(valueObj)[0]]['elementType'] == 'PAGE' ? false : true;
                }
            } else {
                if (!item.hidden && item.name)
                    data[item.name] = item.getValue();
            }
        });
        return data;
    }
}, function () {
    window.uploadChange = function () {
        var resultFile = document.getElementById('svgfile').files[0];
        if (resultFile) {
            var reader = new FileReader(), fileText = '';
            reader.readAsText(resultFile, 'UTF-8');
            reader.onload = function (e) {
                fileText += this.result;
                Ext.getCmp("svgContent").setValue(fileText);
            };
        }
    };
});
