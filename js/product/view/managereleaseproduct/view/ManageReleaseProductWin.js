/**
 * @Description:
 * @author nan
 * @date 2025/1/14
 */
Ext.define("CGP.product.view.managereleaseproduct.view.ManageReleaseProductWin", {
    extend: 'Ext.window.Window',
    modal: true,
    title: 'Release产品',
    productId: null,
    productClazz: null,
    outGrid: null,
    layout: 'fit',
    width: 800,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.product.view.managereleaseproduct.controller.Controller');
        var latestReleaseAttributeVersion = controller.getLatestReleaseAttributeVersion(me.productId);
        var displayInfo = '';
        if (latestReleaseAttributeVersion) {
            displayInfo = latestReleaseAttributeVersion.version + ` (${latestReleaseAttributeVersion._id}) [${latestReleaseAttributeVersion.remark}]`
        } else {
            displayInfo = '<font color="red">无</font>';
        }
        var compatibleVersions = controller.getCompatibleVersion(me.productId);
        var latestProductConfig = controller.getLatestProductConfig(me.productId, latestReleaseAttributeVersion?._id);
        var compatibleVersionStr = '';
        if (compatibleVersions) {
            compatibleVersionStr = compatibleVersions.version + ` [${compatibleVersions.comment}]`

        }
        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    margin: '5 25',
                    width: '100%'
                },
                layout: 'vbox',
                isValidForItems: true,
                diyGetValue: function () {
                    var data = this.getValue();
                    var user = Ext.util.Cookies.get('user');
                    user = Ext.JSON.decode(user);
                    return {
                        product: {
                            id: me.productId,
                            type: me.productClazz == 'com.qpp.cgp.domain.product.ConfigurableProduct' ? 'CONFIGURABLE' : 'SKU',
                            clazz: me.productClazz
                        },
                        viewId: data.configs.viewId,
                        designId: data.configs.designId,
                        bomId: data.configs.bomId,
                        impositionId: data.configs.impositionId,
                        mappingId: data.configs.mappingId,
                        mockupId: data.configs.mockupId,
                        versionProductAttribute: data.versionProductAttribute ? {
                            clazz: 'com.qpp.cgp.domain.product.attribute.VersionedProductAttribute',
                            _id: data.versionProductAttribute?._id
                        } : null,
                        compatibleVersions: data.compatibleVersions ? data.compatibleVersions : null,
                        comment: data.comment,
                        operatorEmail: user.email,
                    };
                },
                items: [
                    {
                        xtype: 'textarea',
                        name: 'comment',
                        itemId: 'comment',
                        fieldLabel: '描述',
                        allowBlank: false,
                        width: 450,
                    },
                    {
                        xtype: 'displayfield',
                        name: 'versionProductAttribute',
                        itemId: 'versionProductAttribute',
                        fieldLabel: '属性版本',
                        value: displayInfo,
                        diyGetValue: function () {
                            return latestReleaseAttributeVersion;
                        }
                    },
                    {
                        xtype: 'checkbox',
                        fieldLabel: '兼容版本',
                        boxLabel: compatibleVersionStr,
                        hidden: compatibleVersions ? false : true,
                        name: 'compatibleVersions',
                        diyGetValue: function () {
                            if (this.inputValue) {
                                return [this.inputValue + '']
                            } else {
                                return null;
                            }
                        },
                        inputValue: compatibleVersions?.version,
                    },
                    {
                        xtype: 'uxfieldset',
                        title: '产品配置',
                        itemId: 'configs',
                        name: 'configs',
                        defaults: {
                            width: '100%',
                            margin: '5 25',
                        },
                        /*      isValid: function () {
                                  var isValid = true;
                                  var me = this;
                                  me.items.items.map(function (item) {
                                      if (item.isValid() == false) {

                                      }
                                  });
                              },*/
                        items: controller.builderFieldsetItems(latestProductConfig)
                    },
                ]
            }
        ];
        me.bbar = {
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.getComponent('form');
                    if (form.isValid() == false) {
                        return;
                    }
                    Ext.Msg.confirm('提示', '是否确定Release产品?', function (selector) {
                        if (selector == 'yes') {
                            var url = adminPath + 'api/productReleases';
                            var jsonData = form.diyGetValue();
                            JSAjaxRequest(url, 'POST', true, jsonData, 'Release产品完成', function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        win.outGrid.store.load();
                                        win.close();
                                    }
                                }
                            }, true);
                        }
                    });
                }
            }
        };
        me.callParent();
    }
});