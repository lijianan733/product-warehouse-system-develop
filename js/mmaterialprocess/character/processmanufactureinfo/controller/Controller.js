/**
 * Created by nan on 2021/11/24.
 */
Ext.define('CGP.mmaterialprocess.character.processmanufactureinfo.controller.Controller', {
    /**
     *
     * @param clazz
     * @param grid
     * @param record
     */
    EditWorkingUnitFeature: function (grid, record) {
        var controller = this;
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            title: i18n.getKey(record ? 'edit' : 'create') + i18n.getKey('workingUnitFeature'),
            layout: 'fit',
            items: [
                {
                    xtype: 'editworkingunitfeatureform'
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var form = win.items.items[0];
                        if (form.isValid()) {
                            var data = '';
                            if (form.diyGetValue) {
                                data = form.diyGetValue();

                            } else {
                                data = form.getValue();
                            }
                            controller.saveFeature(data, win, grid);
                        }
                    }
                }
            },
            listeners: {
                afterrender: function () {
                    var me = this;
                    if (record) {
                        var form = me.items.items[0];
                        if (form.diySetValue) {
                            form.diySetValue(record.getData());
                        } else {
                            form.setValue(record.getData());
                        }
                    }
                }
            }
        });
        win.show();
    },
    saveFeature: function (data, win, grid) {
        var model = new CGP.mmaterialprocess.character.processmanufactureinfo.model.ProcessManufactureInfoModel(data);
        model.save({
            callback: function (record, result) {
                if (result.success) {
                    win.close();
                    if (result.action == "update") {
                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('modifySuccess'))
                    } else {
                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('addsuccessful'))
                    }
                    grid.store.load();
                }
            }
        })
    },
    /**
     * 人工操作的特征
     */
    importMannalRecord: function (grid) {
        var count = 0;
        var model = new CGP.mmaterialprocess.character.processmanufactureinfo.model.ProcessManufactureInfoModel({
            isMannual: true,
            description: '人工操作',
            clazz: "com.qpp.qris.eds.domain.process.character.v2.ManPowerCharacterV2"
        });
        model.save({
            callback: function (record, response) {
                if (response.success) {
                    count++;
                }
                if (count == 2) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('导入成功'));
                    grid.store.load();
                }
            }
        })

        var model = new CGP.mmaterialprocess.character.processmanufactureinfo.model.ProcessManufactureInfoModel({
            isMannual: false,
            description: '非人工操作',
            clazz: "com.qpp.qris.eds.domain.process.character.v2.ManPowerCharacterV2"
        });
        model.save({
            callback: function (record, response) {
                if (response.success) {
                    count++;
                }
                if (count == 2) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('导入成功'));
                    grid.store.load();
                }
            }
        })
    }
})
