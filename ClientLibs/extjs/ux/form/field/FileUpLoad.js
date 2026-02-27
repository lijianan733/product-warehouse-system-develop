/**
 * Created by nan on 2020/3/24.
 * 改组件使用Jquery的方法，主页面要导入相关文件
 * 可以选择图片上传，现在没限制文件类型，且显示上传后的文件地址
 */
Ext.define('Ext.form.field.FileUpLoad', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.fileupload',
    layout: 'hbox',
    fieldLabel: i18n.getKey('filePath'),
    defaults: {},
    allowBlank: true,
    labelAlign: 'left',
    readOnly: false,
    msgTarget: 'side',
    /*2022.4.27新增功能*/
    hiddenDown: false,
    UpFieldLabel: '',
    valueVtype: '',


    /**
     * 允许上传的文件类型列表[]
     */
    allowFileType: null,
    editable: true,
    isShowCompleteUrl: true,//界面保存的是否为完整的url，还是上传后的文件标识
    aimFileServerUrl: adminPath + 'api/files',//指定文件服务器地址
    downLoadUrl: null,//下载文件的接口
    /**
     * 文件上传表单中保存文件数据字段名，有时是file,有时是files,总之你可以自己定义
     */
    formFileName: 'files',
    uploadHandler: null,//自定义上传文件的处理
    filePathCfg: null,//显示路径的textarea的配置
    changeReportTemplateFilePath: function (displayField) {
        var fileUpLoad = this;
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('upload') + i18n.getKey('file'),
            height: 150,
            width: 500,
            modal: true,
            layout: 'fit',
            fileUpLoadField: fileUpLoad,
            items: {
                xtype: 'form',
                itemId: 'fileUpload',
                border: false,
                width: 500,
                height: '100%',
                bbar: ['->',
                    {
                        xtype: 'button',
                        text: i18n.getKey('ok'),
                        iconCls: 'icon_agree',
                        itemId: 'changeReportTemplateFilePathBar',
                        amount: 0,
                        handler: fileUpLoad.uploadHandler || function (button) {
                            var formPanel = this.ownerCt.ownerCt;
                            var win = formPanel.ownerCt;
                            var file = formPanel.getComponent('file');
                            var url = win.fileUpLoadField.aimFileServerUrl + '?access_token=' + Ext.util.Cookies.get('token');
                            var filePath = win.fileUpLoadField.getComponent('filePath');
                            if (!Ext.isEmpty(file.getRawValue())) {
                                var myMask = new Ext.LoadMask(win, {msg: "上传中..."});
                                myMask.show();
                                formPanel.getForm().submit({
                                    url: url,
                                    method: 'POST',
                                    success: function (form, action) {
                                        myMask.hide();
                                        if (win.fileUpLoadField.isShowCompleteUrl) {
                                            filePath.setValue(imageServer + '/' + action.response.data[0].name);
                                        } else {
                                            filePath.setValue(action.response.data[0].name);
                                        }
                                        win.close();
                                    },
                                    failure: function (form, action) {
                                        myMask.hide();
                                        formPanel.getComponent('file').reset();
                                        var msg = action?.response?.data?.message || '上传失败';
                                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey(msg));
                                    }
                                });
                            }
                        }
                    },
                    {
                        xtype: 'button',
                        iconCls: 'icon_cancel',
                        text: i18n.getKey('cancel'),
                        handler: function () {
                            this.ownerCt.ownerCt.ownerCt.close();
                        }
                    }
                ],
                items: [
                    {
                        name: fileUpLoad.formFileName,
                        xtype: 'filefield',
                        width: 450,
                        labelWidth: 50,
                        padding: 20,
                        allowBlank: true,
                        enableKeyEvents: true,
                        buttonText: i18n.getKey('choice'),
                        fieldLabel: fileUpLoad.UpFieldLabel || i18n.getKey('file'),
                        itemId: 'file',
                        supporMultFn: function (field, typeArray) {
                            var fileDom = field.getEl().down('input[type=file]');
                            fileDom.dom.setAttribute("accept", typeArray.join(","));
                            if (!Ext.isEmpty(this.uploadFolder) && this.uploadFolder == true) {
                                fileDom.dom.setAttribute('webkitdirectory', 'webkitdirectory');
                            }
                        },
                        listeners: {
                            afterrender: function () {
                                var container = displayField.ownerCt;
                                if (container.allowFileType) {
                                    this.supporMultFn(this, container.allowFileType);
                                }
                            }
                        }
                    }
                ]
            }
        }).show();
    },
    constructor: function () {
        var me = this;
        me.callParent(arguments)
    },
    setReadOnly: function (readOnly) {
        var me = this;
        me.readOnly = readOnly;
        me.getComponent('filePath').setReadOnly(readOnly);
        me.getComponent('buttonGroup').getComponent('addBtn').setDisabled(readOnly);
    },

    initComponent: function () {
        var me = this;
        me.downLoadUrl = me.downLoadUrl || imageServer;
        me.items = [
            Ext.Object.merge({
                xtype: 'textarea',
                name: 'filePath',
                itemId: 'filePath',
                height: me.height || '100%',
                readOnly: (!me.editable) || me.readOnly,
                flex: 1,
                grow: true,
                allowBlank: me.allowBlank,
                value: null,
                emptyText: me.emptyText,
                vtype: me.valueVtype,
                listeners: {
                    change: function (textarea, newValue, oldValue) {
                        var addBtn = textarea.ownerCt.getComponent('buttonGroup').getComponent('addBtn');
                        /*  if (newValue) {
                              addBtn.setText(i18n.getKey('edit'));
                          } else {
                              addBtn.setText(i18n.getKey('add'));
                          }*/
                    }
                }
            }, me.filePathCfg),
            {
                xtype: 'fieldcontainer',
                layout: {
                    type: 'vbox',
                    align: 'stretchmax'
                },
                width: 70,
                itemId: 'buttonGroup',
                items: [
                    {
                        xtype: 'button',
                        margin: '0 0 5 5',
                        width: 60,
                        itemId: 'addBtn',
                        disabled: me.readOnly,
                        text: i18n.getKey('upload'),
                        handler: function (btn) {
                            var filePath = this.ownerCt.ownerCt.getComponent('filePath');
                            me.changeReportTemplateFilePath(filePath);
                        }
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('download'),
                        //action: 'download',
                        hidden: me.hiddenDown,
                        itemId: 'downloadBtn',
                        width: 60,
                        margin: '0 0 5 5',
                        handler: function () {
                            var fileField = this.ownerCt.ownerCt;
                            var fileName = '';
                            var fileUrl = fileField.getComponent('filePath').getValue();
                            if (!Ext.isEmpty(fileUrl)) {
                                if (fileField.isShowCompleteUrl) {
                                    fileName = fileUrl.split('/').pop();
                                } else {
                                    fileName = fileUrl;
                                    fileUrl = fileField.downLoadUrl + fileName;
                                }

                                //为了拿最新的文件内容，添加一个随机数值，使url取新的文件内容
                                fileUrl = JSSetUrlParams(fileUrl, 'time', new Date().getTime())
                                
                                var x = new XMLHttpRequest();
                                x.open("GET", fileUrl, true);
                                x.responseType = 'blob';
                                x.onload = function (e) {
                                    var url = window.URL.createObjectURL(x.response)
                                    var a = document.createElement('a');
                                    a.href = url
                                    a.download = fileName
                                    a.click()
                                }
                                x.send();
                            }
                        }
                    }
                ]
            }
        ];
        me.callParent();
    },
    setValue: function (data) {
        var me = this;
        var filePath = me.getComponent('filePath');
        filePath.setValue(data);
    },
    getValue: function () {
        var me = this;
        var filePath = me.getComponent('filePath');
        console.log(filePath.getValue())
        return filePath.getValue();
    },
    isValid: function () {
        var me = this;
        me.Errors = {};
        var valid = true;
        var filePath = me.getComponent('filePath');
        valid = filePath.isValid();
        if (valid == false) {
            me.Errors[me.getFieldLabel()] = filePath.getErrors();
        }
        return valid;
    },
    clearInvalid: function () {
        var me = this;
        var filePath = me.getComponent('filePath');
        filePath?.clearInvalid();
    }
})
