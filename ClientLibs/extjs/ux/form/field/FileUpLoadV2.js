/**
 * Created by xiu on 2022/6/7.
 * 改组件使用Jquery的方法，主页面要导入相关文件
 * 可以选择图片上传，现在没限制文件类型，且显示上传后的文件地址
 * 相对第一版 新增功能:
 * 1.图片预览图
 * 2.part full object三种输入返回类型
 * 3.手动输入路径的校验规则
 * 特殊例子：带文件选择的功能,其他展现格式自行拓展
 *                         {
 *                             xtype: 'fileuploadv2',
 *                             valueUrlType: 'part',
 *                             height: 150,
 *                             filePathCfg: {
 *                                 xtype: 'treecombo',
 *                                 height: 56,
 *                                 padding: 0,
 *                                 valueField: 'value',
 *                                 displayField: 'text',
 *                                 dataIndex: 'text',
 *                                 hideTrigger: true,
 *                                 matchFieldWidth: true,
 *                                 store: Ext.create('Ext.data.TreeStore', {
 *                                     fields: [
 *                                         'text', 'value'
 *                                     ],
 *                                     root: {
 *                                         expanded: true,
 *                                         children: [
 *                                             {
 *                                                 text: "fanny pack主导航图标", expanded: true,
 *                                                 children: [
 *                                                     {
 *                                                         text: "icon_Back 白绿.svg",
 *                                                         leaf: true,
 *                                                         value: "e167460ea9f43be8983608f754bb869a.svg"
 *                                                     },
 *                                                 ]
 *                                             },
 *                                         ]
 *                                     }
 *                                 }),
 *                                 initEvents: function () {
 *                                     var me = this;
 *                                     //这里强行调用指定方法，由于是强行写的的，没有EXT类继承体系中的相关字段，无法调用me.callParent
 *                                     me.__proto__.initEvents.apply(this, arguments || []);
 *                                     me.mon(me.inputEl, 'click', me.onTriggerClick, me);
 *                                 },
 *                                 setValue: function (value) {
 *
 *                                     var me = this;
 *                                     value = (value || '').split(',').pop();
 *                                     //这里强行调用指定方法，由于是强行写的的，没有EXT类继承体系中的相关字段，无法调用me.callParent
 *                                     Ext.form.field.Text.prototype.setValue.apply(this, [value] || []);
 *                                 },
 *                             }
 *                         }
 *
 *                          //静态文件
 *                           xtype: 'fileuploadv2',
 *                                 name: 'imageName',
 *                                 itemId: 'imageName',
 *                                 allowBlank: true,
 *                                 formFileName: 'file',
 *                                 valueUrlType: 'part',
 *                                 staticDir: 'model-preview/data/image',//指定文件夹
 *                                 fieldLabel: i18n.getKey('image') + i18n.getKey('name'),
 *
 */

Ext.define('Ext.form.field.FileUpLoadV2', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.fileuploadv2',
    layout: {
        type: 'hbox',
    },
    fieldLabel: i18n.getKey('filePath'),
    defaults: {},
    allowBlank: true,
    labelAlign: 'left',
    readOnly: false,
    msgTarget: 'side',
    /**
     *2022.4.27新增功能
     */
    hiddenDown: false,
    UpFieldLabel: '',
    valueVtype: '',
    /**
     *2022.6.6新增功能
     */
    isShowImage: true,      //是否显示预览图
    isUseParams: false,
    imageSize: 70,          //预览图大小 width and height 也控制输入框大小
    valueUrlType: 'part',   //完整路径 full, 部分路径 part, 文件信息 object
    rawData: null,          //文件的完整信息
    /**
     * 允许上传的文件类型列表[]
     */
    allowFileType: null,
    editable: true,
    aimFileServerUrl: '',//指定文件服务器地址
    staticDir: '',//上传到指定静态目录
    downLoadUrl: null,//下载文件的接口地址，静态目录文件路径为 location.origin +‘/file/static/’
    /**
     * 文件上传表单中保存文件数据字段名，有时是file,有时是files,总之你可以自己定义
     */
    formFileName: 'file',//网络请求中数据key
    uploadHandler: null,//自定义上传文件的处理
    filePathCfg: null,//显示路径的textarea的配置
    uploadCallback: null,//上传后的回调
    extraButton: null,
    downLoadHandler: null,
    verifySuffix: function (fileName) {
        var suffix = `(apng|avif|ico|cur|jpg|jpeg|jfif|pjpeg|pjp|gif|bmp|png|svg|webp)`;
        var regular = new RegExp(suffix);
        return regular.test(fileName);
    },
    getImageComponent: function (imageUrl, imageSize) {    //图片预览组件方法
        var me = this;
        try {
            var title = '';
            if (me.valueUrlType == 'object') {
                var objectTitle =
                    'name: ' + me.rawData?.originalFileName + '\n' +
                    'width: ' + me.rawData?.width + '\n' +
                    'height: ' + me.rawData?.height;
                title = objectTitle;
            } else {
                var urlTitle = 'name: ' + me.rawData;
                title = urlTitle;
            }
            return {
                xtype: 'imagedisplayfield',
                src: imageUrl,
                title: title,
                autoEl: 'div',
                height: imageSize,
                width: imageSize,
                itemId: 'image',
                style: 'cursor: pointer',
            }
        } catch (e) {
            console.log(e)
        }
    },
    openUploadWin: function (displayField) {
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
                            var url = win.fileUpLoadField.aimFileServerUrl;
                            var filePath = win.fileUpLoadField.getComponent('filePath');
                            if (!Ext.isEmpty(file.getRawValue())) {
                                var myMask = new Ext.LoadMask(win, {msg: '上传中...'});
                                myMask.show();
                                formPanel.getForm().submit({
                                    url: url,
                                    method: 'POST',
                                    success: function (form, action) {
                                        myMask.hide();
                                        var errorInfo = [];
                                        var fileValidData = [];
                                        action.response.map(function (item) {
                                            //判断哪些上传成功了
                                            if (item.Success) {
                                                fileValidData.push(item.data);
                                            } else {
                                                //记录报错信息
                                                if (item.ErrMsg) {
                                                    errorInfo.push(item.ErrMsg);
                                                } else {
                                                    const {data} = item,
                                                        {exceptionDetails} = data;
                                                    exceptionDetails?.forEach(messageItem => {
                                                        errorInfo.push(messageItem['message']);
                                                    })
                                                }
                                            }
                                        });
                                        //报错处理
                                        if (errorInfo.length > 0) {
                                            formPanel.getComponent('file').reset();//重置组件的值
                                            Ext.Msg.alert(i18n.getKey('prompt'), errorInfo.join('\n'));
                                        } else {
                                            //成功继续执行
                                            var rawData = fileValidData[0];
                                            rawData.name = rawData.fileName;//兼容旧数据
                                            win.fileUpLoadField.rawData = rawData;
                                            //静态目录
                                            if (win.fileUpLoadField.staticDir) {
                                                filePath.setValue(rawData.path);
                                            } else {
                                                //非静态目录
                                                if (win.fileUpLoadField.valueUrlType == 'full') {
                                                    filePath.setValue(rawData.url);
                                                } else {
                                                    filePath.setValue(rawData.fileName);
                                                }
                                            }
                                            win.close();
                                            //校验图片是否有宽高属性值
                                            if (fileUpLoad.verifySuffix(rawData.originalFileName)) {
                                                if (rawData.width == 0 && rawData.height == 0) {
                                                    Ext.Msg.alert(i18n.getKey('prompt'), '该图片宽高为零,不符合要求');
                                                    fileUpLoad.setValue();
                                                }
                                            }
                                            //上传成功后的回调处理
                                            fileUpLoad.uploadCallback?.bind(fileUpLoad)(win.fileUpLoadField.rawData);
                                        }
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
                        xtype: 'filefield',
                        width: 450,
                        labelWidth: 50,
                        padding: 20,
                        allowBlank: true,
                        enableKeyEvents: true,
                        buttonText: i18n.getKey('choice'),
                        fieldLabel: fileUpLoad.UpFieldLabel || i18n.getKey('file'),
                        itemId: 'file',
                        name: fileUpLoad.formFileName,//form表单字段名
                        supporMultFn: function (field, typeArray) {
                            var fileDom = field.getEl().down('input[type=file]');

                            fileDom.dom.setAttribute('accept', typeArray.join(','));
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
                            },
                            change: function (fileField, value, eOpts) {
                                // 获取文件流
                                var file = fileField.fileInputEl.dom.files[0];
                                // 存储文件流到组件的属性中
                                fileUpLoad.fileStream = file;
                            }
                        }
                    }
                ]
            },
        }).show();
    },
    constructor: function () {
        var me = this;
        //现在使用了这个方式加载js
        me.callParent(arguments)
    },
    setReadOnly: function (readOnly) {
        var me = this;
        me.readOnly = readOnly;
        me.getComponent('filePath').setReadOnly(readOnly);
        me.getComponent('buttonGroup').getComponent('addBtn').setDisabled(readOnly);
    },
    buildAimFileServerUrl: function () {
        var me = this;
        var filePath = imageServer + 'uploadv2';
        if (me.aimFileServerUrl) {
            //专门指定了上传地址
        } else {
            me.aimFileServerUrl = filePath;
            //处理本地测试
            if (location.origin.indexOf('localhost') != -1) {
                me.aimFileServerUrl = 'https://dev-sz-qpson-nginx.qppdev.com/file/file/uploadv2';

                if (me.isUseParams) {
                    me.aimFileServerUrl += '?autoRepair=true&validateRules=ALL';
                }
            }

            if (me.isUseParams) {
                me.aimFileServerUrl += '?autoRepair=true&validateRules=ALL';
            }

            //静态目录
            if (me.staticDir) {
                me.aimFileServerUrl = me.aimFileServerUrl + '?staticDir=' + me.staticDir;
            }
        }
        return me.aimFileServerUrl;
    },
    buildDownLoadUrl: function () {
        var me = this;
        if (me.downLoadUrl) {
            //专门指定了下载地址
        } else {
            //静态目录固定是/file/static/接口
            if (me.staticDir) {
                if (location.origin.indexOf('localhost') != -1) {
                    me.downLoadUrl = 'https://dev-sz-qpson-nginx.qppdev.com/file/static/';
                } else {
                    me.downLoadUrl = location.origin + '/file/static/';
                }
            } else {
                //普通文件的下载地址
                me.downLoadUrl = imageServer;
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.buildAimFileServerUrl();
        me.buildDownLoadUrl();
        me.items = [
            Ext.Object.merge({
                xtype: 'textarea',
                name: 'filePath',
                itemId: 'filePath',
                height: me.isShowImage ? me.imageSize : me.height || '100%',
                // readOnly: (!me.editable) || me.readOnly || (me.valueUrlType == 'object'),
                readOnly: (!me.editable) || me.readOnly,
                flex: 1,
                grow: true,
                /*vtype: 'url',*/
                allowBlank: me.allowBlank,
                value: null,
                emptyText: me.emptyText,
            }, me.filePathCfg),
            {
                xtype: 'fieldcontainer',
                layout: {
                    type: 'vbox',
                    align: 'stretchmax'
                },
                itemId: 'buttonGroup',
                width: 70,
                items: Ext.Array.merge([
                    {
                        xtype: 'button',
                        margin: '0 0 5 5',
                        width: 60,
                        itemId: 'addBtn',
                        disabled: me.readOnly,
                        text: i18n.getKey('upload'),
                        handler: function (btn) {
                            var filePath = this.ownerCt.ownerCt.getComponent('filePath');
                            me.openUploadWin(filePath);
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
                        handler: me.downLoadHandler || function () {
                            var fileField = this.ownerCt.ownerCt;
                            var fileName = '';
                            var fileUrl = fileField.getComponent('filePath').getValue();
                            fileName = fileUrl;
                            if (!Ext.isEmpty(fileUrl)) {
                                if (fileField.staticDir) {
                                    fileUrl = fileField.downLoadUrl + fileUrl;
                                } else {
                                    if (fileField.valueUrlType == 'full') {
                                    } else {
                                        fileUrl = fileField.downLoadUrl + fileUrl;
                                    }
                                }
                            }
                            var fieldName = fileName.split('/').pop();
                            JSDownload(fileUrl, fieldName);
                        }
                    }
                ], me.extraButton || [])
            },
        ];
        me.callParent();
        var filePathField = me.getComponent('filePath');
        filePathField.on('change', function (textarea, newValue, oldValue) {
            var fileField = textarea.ownerCt;
            var imageComp = fileField.getComponent('image');
            if (newValue) {
                var fileType = newValue.substring(newValue.lastIndexOf('.') + 1);
                var isImage = fileField.verifySuffix(fileType);
                if (isImage) {
                    // 删除原先的imageComp
                    fileField.remove(imageComp);
                    if (fileField.isShowImage) {
                        // 添加当前路径的imageCom
                        var imageUrl = '';
                        if (me.staticDir) {
                            imageUrl = me.downLoadUrl + newValue;
                        } else {
                            if (fileField.valueUrlType == 'full') {
                                imageUrl = newValue;
                            } else if (fileField.valueUrlType == 'part') {
                                //处理以前是全路径的旧数据
                                var imageServerUrl = me.downLoadUrl;
                                if (newValue.indexOf(imageServerUrl) != -1) {
                                    var reg = new RegExp(imageServerUrl);
                                    newValue = newValue.replace(reg, '');
                                }
                                imageUrl = me.downLoadUrl + newValue;

                            } else if (fileField.valueUrlType == 'object') {
                                imageUrl = me.downLoadUrl + newValue;
                            }
                        }
                        fileField.add(fileField.getImageComponent(imageUrl, fileField.imageSize));

                    }
                } else {
                    // 原先的imageComp被删除了 需要重新获取当前的imageComp
                    // 如果文件不是图片类型imageComp隐藏
                    imageComp?.hide()

                }
            } else {
                imageComp?.hide()
            }
        });
        me.relayEvents(filePathField, ['change']);
    },
    isValid: function () {
        var me = this;
        me.Errors = {};
        var valid = true;
        var filePath = me.getComponent('filePath');
        if (me.allowBlank == true || me.disabled == true) {
            return valid;
        } else {
            valid = filePath.isValid();
            if (valid == false) {
                me.Errors[me.getFieldLabel()] = filePath.getErrors();
            }
            return valid;
        }
    },
    clearInvalid: function () {
        var me = this;
        var filePath = me.getComponent('filePath');
        filePath?.clearInvalid();
    },
    setValue: function (data) {
        var me = this;
        var filePath = me.getComponent('filePath');
        // 当进入编辑页时 将data赋值给rawData 由getValue返回出去 若有修改rawData将被请求中的rawData覆盖
        me.rawData = data;
        if (Ext.isObject(me.rawData) && me.valueUrlType == 'object') {
            filePath.setValue(data.name)
        } else {
            filePath.setValue(data)
        }
    },
    getValue: function () {
        var me = this;
        var filePath = me.getComponent('filePath');
        if (Ext.isObject(me.rawData) && me.valueUrlType == 'object') {
            return me.rawData;
        } else {
            return filePath.getValue()
        }
    }
})
