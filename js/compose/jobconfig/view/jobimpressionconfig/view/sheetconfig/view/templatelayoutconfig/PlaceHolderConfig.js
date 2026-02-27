/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PlaceHolderConfig", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: ['CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElements',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PositionInitialize'],
    layout: 'column',
    fieldDefaults: {
        labelAlign: 'right',
        width: 280,
        labelWidth: 120,
        margin: 5,
        msgTarget: 'side'
    },
    autoScroll: true,
    scroll: 'vertical',
    border: false,
    data: null,
    localTemplate: null,
    currentOrder: 1,//当前的序号
    initComponent: function () {
        var me = this,
            {localTemplate} = me,
            elementStore = Ext.data.StoreManager.lookup('composingElStore');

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
                editable: false,
                store: elementStore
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
                // colspan: 2
            },
            {
                xtype: 'numberfield',
                name: 'sortOrder',
                fieldLabel: i18n.getKey('sortOrder'),
                itemId: 'sortOrder',
                allowBlank: false,
                minValue: 1,
                value: me.currentOrder,
                allowDecimals: false
            },
            {
                xtype: 'numberfield',
                name: 'contentSortOrder',
                fieldLabel: i18n.getKey('contentElNO'),
                itemId: 'contentSortOrder',
                allowBlank: false,
                minValue: 1,
                value: 1,
                allowDecimals: false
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
                        parentComp.switchShow(newValue)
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
                editable: false,
                //tipInfo: '模板文件为svg类型时,大版内容置顶将强制设为否!', //输入框提示信息
                // 获取文件扩展名
                getFileExtension: function (imageFile) {
                    return imageFile.split('.').pop().toLowerCase();
                },
                listeners: {
                    afterrender: function (comp) {
                        var template = localTemplate.getComponent('template'),
                            value = template.getValue(),
                            fileExtension = comp.getFileExtension(value),
                            isSVG = fileExtension === 'svg';

                        if (isSVG) {
                       /*     comp.setValue(false);
                            comp.setReadOnly(true);
                            comp.setFieldStyle('background-color: silver');*/
                        }
                    }
                }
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
            {
                xtype: 'combo',
                itemId: 'isSignature',
                name: 'isSignature',
                fieldLabel: i18n.getKey('signature'),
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
                editable: false,
                allowBlank: false
            },
            {
                xtype: 'textfield',
                name: '_id',
                fieldLabel: i18n.getKey('template') + i18n.getKey('element'),
                itemId: 'templateElement',
                allowBlank: false,
                value: 'content' + me.currentOrder
            },
            {
                xtype: 'positioninit',
                name: 'positioninit',
                itemId: 'positioninit',
                hidden: true,
                width: '100%',
                disabled: true,
                allowBlank: false,
                showErrors: function () {
                    return true;
                }
            }
        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.data)) {
                comp.setValue(comp.data);
            }
        }
    },
    switchShow: function (init) {
        var me = this;
        var showComp = me.getComponent('templateElement');
        var hiddenComp = me.getComponent('positioninit');
        if (init) {
            showComp = me.getComponent('positioninit');
            hiddenComp = me.getComponent('templateElement')
        }
        showComp.setDisabled(false);
        showComp.show();
        hiddenComp.hide();
        hiddenComp.setDisabled(true);
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.rendered == true) {
            me.items.items.forEach(function (item) {
                if (!item.hidden && item.isValid() == false) {
                    isValid = false;
                }
            });
        }
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        me.data = data;
        var items = me.items.items;
        me.switchShow(data.positionInitialized);
        Ext.Array.each(items, function (item) {
//            item.setValue(data[item.name]);
            if (item.xtype == 'composingelements') {
                item.setSubmitValue(data[item.name], ',');
            } else if (item.xtype == 'positioninit') {
                item.setValue(data);
            } else {
                item.setValue(data[item.name]);
            }
        })
    },
    getValue: function () {
        var me = this;
        var data = me.data || {};
        var items = me.items.items;
        if (Ext.isEmpty(data) || Ext.Object.isEmpty(data)) {
            data.clazz = 'com.qpp.impression.domain.sheet.PlaceHolderConfig';
            data.uniqueId = JSGetUUID();
        }
        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                if (item.xtype == 'composingelements') {
                    data[item.name] = item.getSubmitValue()[0];
                    var elObj = item.getValue();
                    var elClazz = elObj[Object.keys(elObj)[0]]['clazz'];
                    data['isSignature'] = elClazz != 'com.qpp.page.page.config.UnifiedPageConfig';
                    data['contentName'] = elObj[Object.keys(elObj)[0]].name;
                } else if (item.xtype == 'positioninit') {
                    data = Ext.merge(data, item.getValue());
                } else {
                    data[item.name] = item.getValue()
                    //placeHolderModel.set(item.name,item.getValue());
                }
            }
        });
        return data;
    }
});
