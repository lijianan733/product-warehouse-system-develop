/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.technologyfeature.controller.Controller', {
    /**
     *
     * @param clazz
     * @param grid
     * @param record
     */
    editFeature: function (clazz, grid, record) {
        var controller = this;
        var formName = '';
        if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter') {
            formName = 'techfeatureform';
        } else if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter') {
            formName = 'techtypefeatureform';
        } else if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter') {
            formName = 'techrtobjectfeatureform';
        }
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            title: i18n.getKey(record ? 'edit' : 'create') + i18n.getKey('feature'),
            layout: 'fit',
            items: [
                {
                    xtype: formName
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
        var model = new CGP.mmaterialprocess.technologyfeature.model.CharacterFeatureModel(data);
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
    }
})
