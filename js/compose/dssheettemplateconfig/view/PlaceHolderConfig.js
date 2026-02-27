/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.dssheettemplateconfig.view.PlaceHolderConfig", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: ['CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElements',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PositionInitialize'],
    layout: {
        type: 'table',
        columns: 2
    },
    fieldDefaults: {
        labelAlign: 'right',
        width: 320,
        labelWidth: 120,
        msgTarget: 'side'
    },
    autoScroll: true,
    scroll: 'vertical',
    border: false,
    padding: '20',
    data: null,
    pageType: null,
    dataSourceId: null,
    getKeyData: function (dataSourceId) {
        const controller = Ext.create('CGP.compose.dssheettemplateconfig.controller.Controller'),
            url = adminPath + `api/dynamicsize/datasources?&query=&page=1&start=0&limit=1000&filter=[{"name":"_id","value":${dataSourceId},"type":"string"}]`,
            data = controller.getQuery(url)[0];

        return data['selectors'];
    },
    initComponent: function () {
        var me = this,
            {dataSourceId, pageType} = me,
            elmentStore = Ext.data.StoreManager.get('composingElStore');

        // 如果是大版就用combo
        const keyType = pageType === 'dssheettemplateconfig' ? {
            xtype: 'combo',
            fieldLabel: i18n.getKey('key'),
            store: new Ext.data.Store({
                fields: ['key', 'value'],
                data: dataSourceId ? me.getKeyData(dataSourceId) : []
            }),
            displayField: 'key',
            valueField: 'key',
            itemId: 'key',
            name: 'key',
            emptyText: '根据数据源编号生成选项',
            editable: true,
        } : {
            xtype: 'textfield',
            name: 'key',
            fieldLabel: i18n.getKey('key'),
            itemId: 'key',
            allowBlank: true
        }

        me.items = [
            keyType,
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
                store: elmentStore
            },
            {
                xtype: 'numberfield',
                name: 'contentSortOrder',
                fieldLabel: i18n.getKey('contentSortOrder'),
                itemId: 'contentSortOrder',
                allowBlank: false,
                minValue: 1,
                value: 1,
                allowDecimals: false
            },
            {
                xtype: 'numberfield',
                name: 'sortOrder',
                fieldLabel: i18n.getKey('sortOrder'),
                itemId: 'sortOrder',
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
                },
                colspan: 2
            },

            {
                xtype: 'textfield',
                name: '_id',
                fieldLabel: i18n.getKey('template') + i18n.getKey('element'),
                itemId: 'templateElement',
                allowBlank: false,
                colspan: 2
            },
            {
                xtype: 'positioninit',
                name: 'positioninit',
                itemId: 'positioninit',
                hidden: true,
                disabled: true,
                allowBlank: false,
                colspan: 2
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
        var showComp = me.getComponent('templateElement'), hiddenComp = me.getComponent('positioninit');
        if (init) {
            showComp = me.getComponent('positioninit'), hiddenComp = me.getComponent('templateElement')
        }
        showComp.enable();
        showComp.show();
        hiddenComp.hide();
        hiddenComp.disable();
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
        var items = me.items.items;
        me.switchShow(data.positionInitialized);
        Ext.Array.each(items, function (item) {
//            item.setValue(data[item.name]);
            if (item.xtype == 'composingelements') {
                item.setInitialValue([data[item.name]]);
            } else if (item.xtype == 'positioninit') {
                item.setValue(data);
            } else {
                item.setValue(data[item.name]);
            }
        })
    },
    getValue: function () {
        var me = this, data = {clazz: 'com.qpp.impression.domain.sheet.PlaceHolderConfig'};
        //var placeHolderModel=Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.PlaceHolderConfig');
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                if (item.xtype == 'composingelements') {
                    data[item.name] = item.getSubmitValue()[0];
                    var elObj = item.getValue();
                    var elClazz = elObj[Object.keys(elObj)[0]]['clazz'];
                    data['isSignature'] = elClazz != 'com.qpp.page.page.config.UnifiedPageConfig';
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
