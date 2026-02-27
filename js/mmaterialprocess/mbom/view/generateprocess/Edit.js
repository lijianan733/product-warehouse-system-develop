/**
 * Created by nan on 2019/5/17.
 */
Ext.Loader.syncRequire(['CGP.common.valueExV3.ValueExComponentColumn',
    'CGP.common.valueExV3.ValueExField',
    'CGP.mmaterialprocess.mbom.view.generateprocess.model.GenerateProcessModel'])
Ext.onReady(function () {
    var recordId = JSGetQueryString('id');
    var mmtId = JSGetQueryString('mmtId');
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var recordCount = JSGetQueryString('recordCount');
    var createOrEdit = recordId ? 'edit' : 'create';
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var tab = Ext.create('Ext.tab.Panel', {
        createOrEdit: createOrEdit,
        recordId: recordId,
        mmtId: mmtId,
        tbar: [
            {
                xtype: 'button',
                text: i18n.getKey('save'),
                iconCls: 'icon_save',
                disabled: isReadOnly,
                handler: function (btn) {
                    var tab = btn.ownerCt.ownerCt;
                    var controller = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.controller.Controller');
                    controller.saveGenerateProcessConfig(tab);
                }
            },
            {
                xtype: 'multilanguage_button',
                width: 100,
                itemId: 'multilanguage_button',
                btnAlwaysShow: false,
                webType: 'QRIS',
                objectClazz: 'com.qpp.qris.eds.domain.process.OptionalOperation',//com.qpp.qris.eds.domain.tech.TechType com.qpp.qris.eds.domain.tech.Tech
                objectId: recordId
            }
        ],
        getValue: function () {
            var result = {};
            var me = this;
            var baseInfo = me.getComponent('baseInfoForm');
            var inputMapping = me.getComponent('inputMappingGrid');
            var baseInfoValue = baseInfo.getFormValue();
            if (!baseInfo.isValid()) {//校验失败，不再继续执行
                me.setActiveTab(baseInfo);
                return false;
            }
            if (inputMapping) {
                if (inputMapping.store.proxy.data == 0) {
                    me.setActiveTab(inputMapping);
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('inputMapping不能为空'));
                    return;
                }
                var inputMappingValue = {inputMapping: inputMapping.store.proxy.data};
                inputMappingValue.techConditions = [];
                for (var i = 0; i < inputMappingValue.inputMapping.length; i++) {
                    var item = inputMappingValue.inputMapping[i];
                    if (item.condition) {
                        inputMappingValue.techConditions.push({
                            techPath: item.techPath,
                            condition: item.condition
                        })
                        delete inputMappingValue.inputMapping[i].condition;
                    }
                }
                result = Ext.Object.merge(baseInfoValue, inputMappingValue);
            } else {
                result = baseInfoValue;
            }
            if (baseInfo.techType == 'com.qpp.qris.eds.domain.tech.Tech') {
                result.clazz = 'com.qpp.qris.eds.domain.process.OptionalOperation'
            } else {
                result.clazz = 'com.qpp.qris.eds.domain.process.OptionalRouting';
            }
            result.mmt = {
                _id: me.mmtId,
                clazz: 'com.qpp.qris.eds.domain.material.MMType'
            }
            console.log(result);
            return result;
        },
        listeners: {
            afterrender: function (view) {
                if (createOrEdit == 'edit') {
                    CGP.mmaterialprocess.mbom.view.generateprocess.model.GenerateProcessModel.load(recordId, {
                        scope: this,
                        failure: function (record, operation) {
                        },
                        success: function (record, operation) {
                            console.log(record);
                            var baseInfoForm = tab.getComponent('baseInfoForm');
                            baseInfoForm.setFormValue(record.getData());
                            var inputMappingGrid = baseInfoForm.inputMapping;
                            if (record.get('tech').clazz != 'com.qpp.qris.eds.domain.tech.Tech') {
                                var inputMappingData = record.getData().inputMapping;
                                var techConditions = record.getData().techConditions;
                                for (var i = 0; i < inputMappingData.length; i++) {
                                    var item = inputMappingData[i];
                                    for (var j = 0; j < techConditions.length; j++) {
                                        var techConditionsItem = techConditions[j];
                                        if (JSObjectValueEqual(item.techPath, techConditionsItem.techPath)) {
                                            inputMappingData[i].condition = techConditionsItem.condition;
                                        }
                                    }
                                }
                                inputMappingGrid.store.proxy.data = inputMappingData;
                                inputMappingGrid.store.load();
                            }
                        },
                        callback: function (record, operation) {
                        }
                    });
                }
            }
        }
    });
    var inputMapping = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.view.InputMappingGrid', {
        title: (isReadOnly ? i18n.getKey('check') : i18n.getKey(createOrEdit)) + i18n.getKey('inputMapping'),
        isReadOnly: isReadOnly,
        createOrEdit: createOrEdit
    });
    var baseInfoForm = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.view.BaseInfoForm', {
        title: (isReadOnly ? i18n.getKey('check') : i18n.getKey(createOrEdit)) + i18n.getKey('baseInfo'),
        createOrEdit: createOrEdit,
        recordCount: recordCount,
        isReadOnly: isReadOnly,
        inputMapping: inputMapping
    });
    tab.add(baseInfoForm);
    tab.setActiveTab(0);
    page.add(tab);
});
