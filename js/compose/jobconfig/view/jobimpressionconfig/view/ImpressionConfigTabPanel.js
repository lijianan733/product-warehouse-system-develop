/**
 * Created by nan on 2020/7/10.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionConfigTabPanel", {
    extend: 'Ext.tab.Panel',
    deferredRender: false,
    jobConfigId: null,
    recordData: null,
    recordId: null,
    canAddNewPanel: false,
    createOrEdit: 'create',
    version: 'V2',
    requires: [
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionConfigBaseInfoForm',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionTemplateConfigForm',
        'CGP.compose.jobconfig.view.jobimpressionconfig.model.JobImpressionConfigModel',
        'CGP.compose.jobconfig.view.jobimpressionconfig.store.JobImpressionConfigStore'
    ],
    selectionMode: 'SINGLE',//选版模式
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            item.setValue(data);
        }
    },
    addNewPanel: function (btn) {
        //
        var tab = btn.ownerCt.ownerCt;
        var panel = tab.add({
            xtype: 'panel',
            title: 'panel' + tab.items.items.length,
            closable: true
        });
        tab.setActiveTab(panel);
    },
    getValue: function () {
        var me = this;
        var data = {};
        if (!Ext.isEmpty(me.recordData)) {
            data = Ext.merge(data, me.recordData);
        }
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.rendered) {
                data = Ext.Object.merge(data, item.getValue());
            }
        }
        return data;
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.rendered && item.isValid() == false) {
                me.setActiveTab(item);
                isValid = false;
                break;
            }
        }
        return isValid;
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'impressionconfigbaseinfoform',
                title: i18n.getKey('基本信息'),
                itemId: 'baseInfoForm',
                listeners: {
                    show: function (comp) {
                        var parentComp = comp.ownerCt;
                        parentComp.setLoading(false);
                    }
                }
            },
            {
                xtype: 'impressiontemplateconfigform',
                title: i18n.getKey('大版模板列表'),
                itemId: 'templateConfigForm',
                listeners: {
                    // click: function (comp) {
                    //     alert('click');
                    // },
                    show: function (comp) {
                        var parentComp = comp.ownerCt;
                        parentComp.setLoading(false);
                    }
                }
            }
        ];

        me.callParent();

    },
    listeners: {
        afterrender: function (tab) {
            if (tab.jobConfigId) {
                var tabBarSelector = '#' + tab.tabBar.id + ' a';
                var tabBars = Ext.select(tabBarSelector);
                tabBars.each(function (el, c, index) {
                    el.on('click', function (evt, el) {
                        tab.setLoading();
                    });
                });
                // Ext.Array.each(tab.tabBar.items.items,function (el, c, index) {
                //     el.on('click', function (evt, el) {
                //         tab.setLoading();
                //     });
                // });
                var myMask = new Ext.LoadMask(tab, {msg: "加载中..."});
                myMask.show();
                tab.updateLayout();
                Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.store.JobImpressionConfigStore', {
                    params: {
                        filter: Ext.JSON.encode([
                            {
                                name: 'jobConfigId',
                                type: 'number',
                                value: tab.jobConfigId
                            }
                        ])
                    },
                    listeners: {
                        load: function (store, records) {
                            myMask.hide();
                            var jobImpressionConfig = top.Ext.getCmp('tabs').getComponent('jobImpressionConfig')
                            //加载时，没有配置，就是直接v2
                            if (records.length == 0) {
                                tab.recordData = null;
                                tab.createOrEdit = 'create';
                                tab.version = 'V2';
                                jobImpressionConfig.setTitle(i18n.getKey('create') + i18n.getKey('大版配置'));

                            } else {
                                tab.createOrEdit = 'edit';
                                jobImpressionConfig.setTitle(i18n.getKey('edit') + i18n.getKey('大版配置'));
                                tab.recordData = records[0].getData();
                                //根据selectionMode，impressionSelectExpression，selectConfig字段来判断版本
                                //有根据selectionMode的就是v1,没有的就是v2
                                tab.version = Ext.isEmpty(tab.recordData.selectionMode) ? 'V2' : 'V1';
                                //如果有selectConfig配置，就直接是v2
                                if (tab.recordData.selectConfig) {
                                    tab.version = 'V2';
                                }
                                if (tab.version == 'V2' && tab.recordData.selectConfig) {
                                    tab.recordData.selectionMode = tab.recordData.selectConfig.clazz.indexOf('SingleSelectConfig') > 0 ? 'SINGLE' : 'MULTI';
                                }
                                tab.setValue(tab.recordData);
                            }
                        }
                    }
                })
            }
        }
    }
})
