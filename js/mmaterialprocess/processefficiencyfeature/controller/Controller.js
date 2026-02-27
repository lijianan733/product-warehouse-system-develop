/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.processefficiencyfeature.controller.Controller', {
    /**
     *
     * @param clazz
     * @param grid
     * @param record
     */
    editFeature: function (clazz, grid, record) {
        var controller = this;
        var formName = '';
        if (clazz == 'com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription') {
            formName = 'cmykimpressionfeatureform';
        } else if (clazz == 'com.qpp.qris.eds.domain.efficiency.ProcessEfficiencyInputDescription') {
            formName = 'processefficiencyinputfeatureform';
        }
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            title: i18n.getKey(record ? 'edit' : 'create') + i18n.getKey('feature'),
            layout: 'fit',
            items: [
                {
                    xtype: formName,
                    margin: 10,
                    border: false,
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
                            form.diySetValue(record.raw);
                        } else {
                            form.setValue(record.raw);
                        }
                    }
                }
            }
        });
        win.show();
    },
    saveFeature: function (data, win, grid) {
        var url = mBomApiPath + 'api/eds/processEfficiencyCharacters';
        var method = 'POST';
        if (data._id) {
            url += '/' + data._id;
            method = 'PUT';
        }
        JSAjaxRequest(url, method, false, data, null, function (require, success, response) {
            if (success) {
                win.close();
                grid.store.load();
            }
        })
    }
})
