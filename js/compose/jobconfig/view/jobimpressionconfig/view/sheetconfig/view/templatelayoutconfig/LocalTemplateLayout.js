/**
 * Created by admin on 2020/7/9.
 */
Ext.Loader.syncRequire(["CGP.common.field.TemplateUpload"]);
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.LocalTemplateLayout", {
    extend: "Ext.ux.form.ErrorStrickForm",
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        msgTarget: 'side'
    },
    layout: {
        type: 'table',
        columns: 3
    },
    width: "100%",
    padding: '0 20 20',
    autoScroll: true,
    scroll: 'vertical',
    border: false,
    data: null,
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
    switchShow: function (layout) {
        var me = this;
        var FixLayoutConfig = me.getComponent('FixLayoutConfig');
        var GridLayout = me.getComponent('GridLayoutConfig');
        var FloatLayoutConfig = me.getComponent('FloatLayoutConfig');
        FixLayoutConfig.setVisible(layout == 'FixLayoutConfig');
        FixLayoutConfig.setDisabled(!layout == 'FixLayoutConfig');
        GridLayout.setVisible(layout == 'GridLayoutConfig');
        GridLayout.setDisabled(!layout == 'GridLayoutConfig');
        FloatLayoutConfig.setVisible(layout == 'FloatLayoutConfig');
        FloatLayoutConfig.setDisabled(!layout == 'FloatLayoutConfig');
        me.doLayout();

    },
    setValue: function (data) {
        var me = this, isFixLayout = false;
        var items = me.items.items;
        me.switchShow(data['layoutConfig']['clazz'].split('.').pop());
        Ext.Array.each(items, function (item) {
            if (!item.hidden && data[item.name]) {
                if (item.name == 'template') {
                    item.setValue(data[item.name].location);
                } else if (item.itemId == 'comboLayoutConfig') {
                    var clazz = data[item.name].clazz;
                    item.setValue(clazz.substr(clazz.lastIndexOf('.') + 1));
                } else {
                    item.setValue(data[item.name]);
                }
            }
        })
    },
    getValue: function () {
        var me = this, data = {"clazz": 'com.qpp.impression.domain.container.LocalTemplateLayoutConfig'};
        var items = me.items.items;

        Ext.Array.each(items, function (item) {

            if (!item.hidden) {
                if (item.name == 'template') {
                    data[item.name] = {
                        "location": item.getValue(),
                        clazz: 'com.qpp.impression.domain.container.template.TemplateConfig'
                    };
                } else if (item.itemId != 'LayoutConfig') {
                    data[item.name] = item.getValue();
                }
            }
        });
        return data;
    },

    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.Controller');
        me.items = [
            {
                xtype: 'templatefield',
                name: 'template',
                fieldLabel: i18n.getKey('template'),
                itemId: 'template',
                allowBlank: false,
                url: composingPath + 'api/templates/upload?type=',
                useType: 'IMPRESSION',
                allowFileType: ['.svg', '.pdf'],
                downloadUrl: adminPath.split('cgp-rest')[0] + 'composing-config-management/api/templates/download',
                // 获取文件扩展名
                getFileExtension: function (imageFile) {
                    return imageFile.split('.').pop().toLowerCase();
                },

                listeners: {
                    afterrender: function (comp) {
                        var container = comp.ownerCt,
                            fileName = comp.getComponent('fileName');

                        fileName.on('change', function (file, value) {
                            var container = comp.ownerCt,
                                fileExtension = comp.getFileExtension(value),
                                fixLayoutConfig = container.getComponent('FixLayoutConfig'),
                                placeholders = fixLayoutConfig.getComponent('placeholders'),
                                gridData = placeholders.gridConfig.store.proxy.data;

                            if (fileExtension === 'svg' && placeholders.isVisible()) {
                                file.localData = JSON.parse(JSON.stringify(gridData));
                                gridData.forEach(item => {
                                    item['isOverridePage'] = false;
                                })
                            } else {
                                if (file?.localData?.length) {
                                    placeholders.gridConfig.store.proxy.data = file.localData;
                                }
                            }

                            placeholders.gridConfig.store.load();
                        })
                    }
                }
            },
            {
                xtype: 'combo',
                itemId: 'comboLayoutConfig',
                name: 'layoutConfig',
                fieldLabel: i18n.getKey('LayoutConfig'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "FixLayoutConfig", "displayName": i18n.getKey('FixLayoutConfig')},
                        {"value": "GridLayoutConfig", "displayName": i18n.getKey('GridLayoutConfig')},
                        {"value": "FloatLayoutConfig", "displayName": i18n.getKey('FloatLayoutConfig')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'FixLayoutConfig',
                allowBlank: false,
                editable: false,
                currentLayoutData: null,
                listeners: {
                    change: function (el, newValue, oldValue) {
                        var parentComp = el.ownerCt;
                        //gird布局和flow切换时，记录最新的布局相关数据
                        parentComp.switchShow(newValue);
                        setTimeout(function () {
                            console.log(el.currentLayoutData);
                            if (oldValue == 'GridLayoutConfig' || oldValue == 'FloatLayoutConfig') {
                                var currentData = null;
                                if (oldValue == 'GridLayoutConfig') {
                                    currentData = parentComp.getComponent('GridLayoutConfig').getValue();
                                    el.currentLayoutData = {
                                        composingArea: currentData.composingArea,
                                        horizonAlign: currentData.horizonAlign,
                                        verticalAlign: currentData.verticalAlign,
                                    };
                                }
                                if (oldValue == 'FloatLayoutConfig') {
                                    currentData = parentComp.getComponent('FloatLayoutConfig').getValue();
                                    el.currentLayoutData = {
                                        composingArea: currentData.composingArea,
                                        layoutAlign: currentData.layoutAlign
                                    };
                                }
                            }
                            if ((newValue == 'GridLayoutConfig' || newValue == 'FloatLayoutConfig')
                                && !Ext.isEmpty(el.currentLayoutData)) {
                                if (newValue == 'GridLayoutConfig') {
                                    parentComp.getComponent('GridLayoutConfig').setValue({
                                        composingArea: currentData.composingArea,
                                        horizonAlign: currentData?.layoutAlign?.horizontalAlign,
                                        verticalAlign: currentData?.layoutAlign?.verticalAlign,
                                    });
                                } else if (newValue == 'FloatLayoutConfig') {
                                    parentComp.getComponent('FloatLayoutConfig').setValue({
                                        composingArea: currentData.composingArea,
                                        layoutAlign: {
                                            horizontalAlign: currentData.horizonAlign,
                                            verticalAlign: currentData.verticalAlign
                                        }
                                    });
                                }
                            }
                        }, 500);
                    }
                }
            },
            //无作用调整布局用
            {
                xtype: 'displayfield',
                itemId: 'nullDisplay',
                flex: 1,
                value: ' '
            },
            Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.FixLayoutConfig", {
                itemId: 'FixLayoutConfig',
                name: 'layoutConfig',
                data: null,
                hideMode: 'offsets',
                colspan: 3
            }),
            Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.GridLayoutConfig", {
                itemId: 'GridLayoutConfig',
                name: 'layoutConfig',
                hidden: true,
                disabled: true,
                hideMode: 'offsets',
                data: null,
                colspan: 3
            }),
            Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.FloatLayoutConfig", {
                itemId: 'FloatLayoutConfig',
                name: 'layoutConfig',
                hidden: true,
                disabled: true,
                hideMode: 'offsets',
                data: null,
                colspan: 3
            }),

        ]
        me.callParent();
    }
})
