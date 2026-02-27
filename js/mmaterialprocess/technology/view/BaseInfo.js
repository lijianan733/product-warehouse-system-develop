/**
 *详细页
 **/
Ext.define('CGP.mmaterialprocess.technology.view.BaseInfo', {
    extend: 'Ext.form.Panel',
    requires: ['CGP.mmaterialprocess.technology.config.Config', 'CGP.mmaterialprocess.technology.view.TechnologyCategoryGridField'],
    alias: 'widget.infodetail',
    padding: 30,
    defaultType: 'textfield',
    defaults: {
        width: 450,
        labelAlign: 'left',
        labelWidth: 100
    },
    itemId: 'baseInfo',
    editOrNew: 'add',
    getValue: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.disabled == false) {
                if (item.diyGetValue) {
                    result[item.getName()] = item.diyGetValue();
                } else if (item.getValue) {
                    result[item.getName()] = item.getValue();
                }
            }
        }
        return result;
    },
    initComponent: function () {
        var me = this;
        var techTypeStore = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
            autoLoad: true
        });
        var UseableDevicesStore = Ext.create('CGP.mmaterialprocess.useabledevices.store.UseableDevicesStore')
        techTypeStore.load();
        me.items = [
            {
                fieldLabel: i18n.getKey('id'),
                name: '_id',
                //hidden: true,
                fieldStyle: 'background-color:silver',
                itemId: 'id',
                hidden: me.editOrNew == 'add',
                readOnly: true
            },
            {
                fieldLabel: i18n.getKey('type'),
                name: 'type',
                //hidden: true,
                fieldStyle: 'background-color:silver',
                readOnly: true,
                itemId: 'type'
            },
            {
                fieldLabel: i18n.getKey('name'),
                name: 'name',
                itemId: 'name'
            },
            {
                fieldLabel: i18n.getKey('code'),
                name: 'code',
                itemId: 'code',
                allowBlank: false,
            },
            /*      {
                      fieldLabel: i18n.getKey('techType'),
                      name: 'techType',
                      xtype: 'combo',
                      triggerCls: 'x-form-clear-trigger',
                      trigger2Cls: 'x-form-arrow-trigger',
                      editable: false,
                      store: techTypeStore,
                      onTrigger1Click: function () {//按钮操作
                          var me = this;
                          var treePanel = me.ownerCt.ownerCt;
                          me.reset();
                          me.store.load();
                      },
                      listeners: {
                          change: function (field, newValue, oldValue) {
                              if (field.store.isLoading()) {
                                  field.store.on('load', function () {
                                      var techType = field.store.findRecord('_id', newValue).getData();
                                      var rtObjectPanel = field.ownerCt.ownerCt.getComponent('rtTypeObject');
                                      if (rtObjectPanel) {
                                          rtObjectPanel.refreshData(techType)
                                      }
                                  }, field.store, {
                                      single: true
                                  });
                              } else {
                                  var techType = field.store.findRecord('_id', newValue).getData();
                                  var rtObjectPanel = field.ownerCt.ownerCt.getComponent('rtTypeObject');
                                  if (rtObjectPanel) {
                                      rtObjectPanel.refreshData(techType)
                                  }
                              }

                          }
                      },
                      valueField: '_id',
                      displayField: 'diyDisplayName',
                      itemId: 'techType'
                  },*/
            {
                xtype: 'gridcombo',
                multiSelect: false,
                fieldLabel: i18n.getKey('techType'),
                name: 'techType',
                haveReset: true,
                editable: false,
                store: techTypeStore,
                valueField: '_id',
                matchFieldWidth: false,
                displayField: 'diyDisplayName',
                itemId: 'techType',
                onTrigger1Click: function () {//按钮操作
                    var me = this;
                    var treePanel = me.ownerCt.ownerCt;
                    me.reset();
                    me.store.load();
                },

                listeners: {
                    change: function (field, newValue, oldValue) {
                        var rtObjectPanel = field.ownerCt.ownerCt.getComponent('rtTypeObject');
                        if (!Ext.Object.isEmpty(newValue)) {
                            if (field.store.isLoading()) {
                                field.store.on('load', function () {
                                    var techType = newValue[field.getSubmitValue()[0]];
                                    if (rtObjectPanel) {
                                        rtObjectPanel.refreshData(techType)
                                    }
                                }, field.store, {
                                    single: true
                                });
                            } else {
                                var techType = newValue[field.getSubmitValue()[0]];
                                if (rtObjectPanel) {
                                    rtObjectPanel.refreshData(techType)
                                }
                            }
                        } else {
                            if (rtObjectPanel) {
                                rtObjectPanel.refreshData()
                            }
                        }
                        if (rtObjectPanel.ownerCt.data.clazz == 'com.qpp.qris.eds.domain.tech.Tech') {
                            //tech类型时，选择了tech才有rtType,rtObject
                            if (!Ext.Object.isEmpty(newValue)) {
                                rtObjectPanel.tab.show();
                            } else {
                                rtObjectPanel.tab.hide();
                            }
                        }

                    }
                },
                filterCfg: {
                    height: 80,
                    width: 350,
                    layout: {
                        type: 'column',
                        columns: 2
                    },

                    items: [
                        {
                            name: '_id',
                            xtype: 'textfield',
                            hideTrigger: true,
                            fieldLabel: i18n.getKey('id'),
                            itemId: 'id',
                            isLike: false,
                        },
                        {
                            name: 'clazz',
                            xtype: 'textfield',
                            hideTrigger: true,
                            fieldLabel: i18n.getKey('clazz'),
                            itemId: 'clazz',
                            isLike: false,
                            hidden: true,
                            allowReset: false,
                            value: 'com.qpp.qris.eds.domain.tech.TechType'
                        }
                    ]
                },
                gridCfg: {
                    viewConfig: {
                        enableTextSelection: true
                    },
                    height: 280,
                    width: 380,
                    columns: [
                        {
                            text: i18n.getKey('techType'),
                            dataIndex: 'diyDisplayName',
                            tdCls: 'vertical-middle',
                            flex: 1,
                            renderer: function (value, metadata, record) {
                                return value;
                            }
                        }
                    ],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: techTypeStore,
                        //displayInfo : true,  是否显示，分页信息
                        //displayMsg : 'Displaying {0} - {1} of {2}', //显示的分页信息
                        emptyMsg: i18n.getKey('noData')
                    }),
                },
                diyGetValue: function () {
                    var me = this;
                    return me.getSubmitValue()[0];
                }
            },
            {
                fieldLabel: i18n.getKey('可选机台'),
                name: 'optionalDevices',
                xtype: 'gridcombo',
                editable: false,
                multiSelect: true,
                displayField: 'code',
                itemId: 'optionalDevices',
                matchFieldWidth: false,
                store: UseableDevicesStore,
                gridCfg: {
                    viewConfig: {
                        enableTextSelection: true
                    },
                    height: 280,
                    width: 380,
                    selType: 'checkboxmodel',
                    columns: [
                        {
                            text: i18n.getKey('可选机台'),
                            dataIndex: 'code',
                            tdCls: 'vertical-middle',
                            flex: 1,
                            renderer: function (value, metadata, record) {
                                return value + '(' + record.get('_id') + ')';
                            }
                        }
                    ],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: UseableDevicesStore,
                        /*displayInfo: true,
                        displayMsg: 'Displaying {0} - {1} of {2}',*/
                        emptyMsg: i18n.getKey('noData')
                    })
                }
            },
            {
                xtype: 'technologyCategoryGridField',
                diyGetValue: function () {
                    return this.getSubmitValue();
                }
            },
            {
                fieldLabel: i18n.getKey('description'),
                name: 'description',
                xtype: 'textarea',
                itemId: 'description'
            }
        ];
        me.title = i18n.getKey('information');
        me.callParent(arguments);

    },
    refreshData: function (data) {
        var me = this;
        if (data) {
            Ext.Array.each(me.items.items, function (item) {
                if (item.name == 'type') {
                    item.setValue(data.clazz.split('.').pop());

                } else if (item.name == 'techType') {
                    item.setInitialValue(data.techType ? [data.techType.idReference] : []);
                } else if (item.name == 'optionalDevices') {
                    if (data[item.name]) {
                        item.setValue(data[item.name]);
                    }
                } else if (item.name == 'categories') {
                    item.setInitialValue(data[item.name]);
                } else {
                    item.setValue(data[item.name]);
                }
            });
        }
    }
});
