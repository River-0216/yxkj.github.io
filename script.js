// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initHeroSlider();
    initScrollEffects();
    initMobileMenu();
    initSearch();
    initAboutNavigation();
    initLanguageSwitch();
});

// 更新详细服务页面
function updateDetailedServices(services) {
    // 更新服务页面标题（匹配 .services-detail-section 结构）
    const serviceTitle = document.querySelector('.services-detail-section .section-title');
    const serviceSubtitle = document.querySelector('.services-detail-section .section-subtitle');

    if (serviceTitle) serviceTitle.textContent = services.title;
    if (serviceSubtitle) serviceSubtitle.textContent = services.subtitle;

    // 更新晶圆测试页面
    updateWaferTestPage(services.wafer_test);

    // 更新芯片成品测试页面
    updateFinalTestPage(services.final_test);

    // 更新可靠性实验页面
    updateReliabilityTestPage(services.reliability_test);
}

// 更新晶圆测试页面
function updateWaferTestPage(waferTest) {
    // 匹配 #wafer-test.service-detail
    const waferSection = document.getElementById('wafer-test');
    if (!waferSection) return;

    // 标题与副标题
    const title = waferSection.querySelector('.service-detail-title');
    const subtitle = waferSection.querySelector('.service-detail-subtitle');
    if (title) title.textContent = waferTest.title;
    if (subtitle) subtitle.textContent = waferTest.subtitle;

    const items = waferSection.querySelectorAll('.service-detail-item');

    // 概述
    if (items[0]) {
        const h4 = items[0].querySelector('h4');
        const p = items[0].querySelector('p');
        if (h4) h4.textContent = waferTest.overview.title;
        if (p) p.textContent = waferTest.overview.content;
    }

    // 技术规格
    if (items[1]) {
        const h4 = items[1].querySelector('h4');
        const ul = items[1].querySelector('ul');
        if (h4) h4.textContent = waferTest.specs.title;
        if (ul && Array.isArray(waferTest.specs.items)) {
            ul.innerHTML = waferTest.specs.items.map(it => `<li>${it}</li>`).join('');
        }
    }

    // 测试流程
    if (items[2]) {
        const h4 = items[2].querySelector('h4');
        const ol = items[2].querySelector('ol');
        if (h4) h4.textContent = waferTest.process.title;
        if (ol && Array.isArray(waferTest.process.items)) {
            ol.innerHTML = waferTest.process.items.map(it => `<li>${it}</li>`).join('');
        }
    }

    // 应用领域
    if (items[3]) {
        const h4 = items[3].querySelector('h4');
        const p = items[3].querySelector('p');
        if (h4) h4.textContent = waferTest.applications.title;
        if (p) p.textContent = waferTest.applications.content;
    }

    // 绑定英雄页内容
    updateSectionHeroPages(waferSection, waferTest.hero_pages);
}

// 更新芯片成品测试页面
function updateFinalTestPage(finalTest) {
    // 匹配 #final-test.service-detail
    const finalSection = document.getElementById('final-test');
    if (!finalSection) return;

    // 标题与副标题
    const title = finalSection.querySelector('.service-detail-title');
    const subtitle = finalSection.querySelector('.service-detail-subtitle');
    if (title) title.textContent = finalTest.title;
    if (subtitle) subtitle.textContent = finalTest.subtitle;

    const items = finalSection.querySelectorAll('.service-detail-item');

    // 测试范围
    if (items[0]) {
        const h4 = items[0].querySelector('h4');
        const ul = items[0].querySelector('ul');
        if (h4) h4.textContent = finalTest.test_range.title;
        if (ul && Array.isArray(finalTest.test_range.items)) {
            ul.innerHTML = finalTest.test_range.items.map(it => `<li>${it}</li>`).join('');
        }
    }

    // 测试设备
    if (items[1]) {
        const h4 = items[1].querySelector('h4');
        const p = items[1].querySelector('p');
        if (h4) h4.textContent = finalTest.equipment.title;
        if (p) p.textContent = finalTest.equipment.content;
    }

    // 服务流程
    if (items[2]) {
        const h4 = items[2].querySelector('h4');
        const ol = items[2].querySelector('ol');
        if (h4) h4.textContent = finalTest.process.title;
        if (ol && Array.isArray(finalTest.process.items)) {
            ol.innerHTML = finalTest.process.items.map(it => `<li>${it}</li>`).join('');
        }
    }

    // 质量标准
    if (items[3]) {
        const h4 = items[3].querySelector('h4');
        const p = items[3].querySelector('p');
        if (h4) h4.textContent = finalTest.quality.title;
        if (p) p.textContent = finalTest.quality.content;
    }

    // 绑定英雄页内容
    updateSectionHeroPages(finalSection, finalTest.hero_pages);
}

// 更新可靠性实验页面
function updateReliabilityTestPage(reliabilityTest) {
    // 匹配 #reliability-test.service-detail
    const reliabilitySection = document.getElementById('reliability-test');
    if (!reliabilitySection) return;

    // 标题与副标题
    const title = reliabilitySection.querySelector('.service-detail-title');
    const subtitle = reliabilitySection.querySelector('.service-detail-subtitle');
    if (title) title.textContent = reliabilityTest.title;
    if (subtitle) subtitle.textContent = reliabilityTest.subtitle;

    const items = reliabilitySection.querySelectorAll('.service-detail-item');

    // 测试原理
    if (items[0]) {
        const h4 = items[0].querySelector('h4');
        const p = items[0].querySelector('p');
        if (h4) h4.textContent = reliabilityTest.principle.title;
        if (p) p.textContent = reliabilityTest.principle.content;
    }

    // 测试条件
    if (items[1]) {
        const h4 = items[1].querySelector('h4');
        const ul = items[1].querySelector('ul');
        if (h4) h4.textContent = reliabilityTest.conditions.title;
        if (ul && Array.isArray(reliabilityTest.conditions.items)) {
            ul.innerHTML = reliabilityTest.conditions.items.map(it => `<li>${it}</li>`).join('');
        }
    }

    // 测试周期
    if (items[2]) {
        const h4 = items[2].querySelector('h4');
        const p = items[2].querySelector('p');
        if (h4) h4.textContent = reliabilityTest.cycle.title;
        if (p) p.textContent = reliabilityTest.cycle.content;
    }

    // 可靠性分析
    if (items[3]) {
        const h4 = items[3].querySelector('h4');
        const p = items[3].querySelector('p');
        if (h4) h4.textContent = reliabilityTest.analysis.title;
        if (p) p.textContent = reliabilityTest.analysis.content;
    }

    // 绑定英雄页内容
    updateSectionHeroPages(reliabilitySection, reliabilityTest.hero_pages);
}

// 绑定服务详细页的英雄页内容（标题、描述、特性、图片alt）
function updateSectionHeroPages(sectionEl, heroPages) {
    if (!sectionEl || !Array.isArray(heroPages)) return;

    const pageEls = sectionEl.querySelectorAll('.hero-pages-wrapper .hero-page');
    pageEls.forEach((pageEl, idx) => {
        const data = heroPages[idx];
        if (!data) return;

        const titleEl = pageEl.querySelector('.hero-title');
        const descP = pageEl.querySelector('.hero-description p');
        const featuresUl = pageEl.querySelector('.hero-features');
        const imgEl = pageEl.querySelector('.machine-image');

        if (titleEl && data.title) titleEl.textContent = data.title;
        if (descP && data.description) descP.textContent = data.description;
        if (featuresUl) {
            if (Array.isArray(data.features)) {
                featuresUl.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');
            } else {
                featuresUl.innerHTML = '';
            }
        }
        if (imgEl && data.image_alt) imgEl.setAttribute('alt', data.image_alt);
    });
}

// 更新关于宜欣页面
function updateAboutSection(about) {
    // 更新主标题和副标题
    const aboutTitle = document.querySelector('.about-section .section-title');
    const aboutSubtitle = document.querySelector('.about-section .section-subtitle');
    if (aboutTitle) aboutTitle.textContent = about.title;
    if (aboutSubtitle) aboutSubtitle.textContent = about.subtitle;
    
    // 更新导航按钮（如果存在的话）
    const navButtons = document.querySelectorAll('.about-nav-btn');
    if (navButtons.length > 0) {
        if (navButtons[0]) navButtons[0].textContent = about.nav_buttons.company_profile;
        if (navButtons[1]) navButtons[1].textContent = about.nav_buttons.corporate_culture;
        if (navButtons[2]) navButtons[2].textContent = about.nav_buttons.qualifications;
        if (navButtons[3]) navButtons[3].textContent = about.nav_buttons.development_history;
    }
    
    // 更新公司简介
    updateCompanyProfile(about.company_profile);
    
    // 更新企业文化
    updateCorporateCulture(about.corporate_culture);
    
    // 更新资质认证
    updateQualifications(about.qualifications);
    
    // 更新发展历程
    updateDevelopmentHistory(about.development_history);
}

// 更新公司简介
function updateCompanyProfile(profile) {
    const profileSection = document.getElementById('company-profile');
    if (!profileSection) return;
    
    // 标题位于 .about-page-content 下的 h3
    const titleEl = profileSection.querySelector('.about-page-content h3');
    if (titleEl) titleEl.textContent = profile.title;
    
    // 介绍段落为 .intro-text 下的两个 p
    const introParagraphs = profileSection.querySelectorAll('.intro-text p');
    if (introParagraphs[0]) introParagraphs[0].textContent = profile.intro;
    if (introParagraphs[1]) introParagraphs[1].textContent = profile.description;
    
    // 更新统计数据标签
    const stats = profileSection.querySelectorAll('.company-stats .stat-item');
    if (stats[0]) {
        const label = stats[0].querySelector('.stat-label');
        if (label) label.textContent = profile.stats.founded.label;
    }
    if (stats[1]) {
        const label = stats[1].querySelector('.stat-label');
        if (label) label.textContent = profile.stats.centers.label;
    }
    if (stats[2]) {
        const label = stats[2].querySelector('.stat-label');
        if (label) label.textContent = profile.stats.clients.label;
    }
    if (stats[3]) {
        const label = stats[3].querySelector('.stat-label');
        if (label) label.textContent = profile.stats.precision.label;
    }
    
    // 更新主要服务标题
    const servicesTitle = profileSection.querySelector('.company-services h4');
    if (servicesTitle) servicesTitle.textContent = profile.services.title;
    
    // 更新服务项（按照数据对象的属性顺序）
    const serviceItems = profileSection.querySelectorAll('.company-services .service-item');
    const serviceKeys = Object.keys(profile.services).filter(key => key !== 'title');
    
    serviceKeys.forEach((key, index) => {
        if (serviceItems[index]) {
            const t = serviceItems[index].querySelector('h5');
            const d = serviceItems[index].querySelector('p');
            if (t) t.textContent = profile.services[key].title;
            if (d) d.textContent = profile.services[key].desc;
            
            // 添加点击事件，根据服务类型跳转到对应的解决方案页面
            serviceItems[index].addEventListener('click', function() {
                let targetId;
                switch(key) {
                    case 'other':
                        targetId = '#reliability-test';
                        break;
                    case 'wafer_test':
                        targetId = '#wafer-test';
                        break;
                    case 'final_test':
                        targetId = '#final-test';
                        break;
                    case 'reliability_test':
                        targetId = '#reliability-test';
                        break;
                    default:
                        return;
                }
                
                // 先切换到解决方案页面
                window.location.hash = 'services';
                
                // 然后滚动到对应的模块
                setTimeout(() => {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        const headerHeight = document.querySelector('.header').offsetHeight;
                        const targetPosition = targetElement.offsetTop - headerHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }, 100);
            });
        }
    });
}

// 更新企业文化
function updateCorporateCulture(culture) {
    const cultureSection = document.getElementById('corporate-culture');
    if (!cultureSection) return;
    
    // 标题
    const titleEl = cultureSection.querySelector('.about-page-content h3');
    if (titleEl) titleEl.textContent = culture.title;
    
    // 顶部四宫格：使命、愿景、核心价值观、经营理念（按顺序）
    const gridItems = cultureSection.querySelectorAll('.culture-grid .culture-item');
    if (gridItems[0]) {
        const h4 = gridItems[0].querySelector('h4');
        const p = gridItems[0].querySelector('p');
        if (h4) h4.textContent = culture.mission.title;
        if (p) p.textContent = culture.mission.content;
    }
    if (gridItems[1]) {
        const h4 = gridItems[1].querySelector('h4');
        const p = gridItems[1].querySelector('p');
        if (h4) h4.textContent = culture.vision.title;
        if (p) p.textContent = culture.vision.content;
    }
    if (gridItems[2]) {
        const h4 = gridItems[2].querySelector('h4');
        const p = gridItems[2].querySelector('p');
        if (h4) h4.textContent = culture.values.title;
        if (p) p.textContent = culture.values.content;
    }
    if (gridItems[3]) {
        const h4 = gridItems[3].querySelector('h4');
        const p = gridItems[3].querySelector('p');
        if (h4) h4.textContent = culture.philosophy.title;
        if (p) p.textContent = culture.philosophy.content;
    }
    
    // 下方三段：团队精神、创新文化、客户导向（按顺序）
    const detailSections = cultureSection.querySelectorAll('.culture-details .culture-section');
    if (detailSections[0]) {
        const h4 = detailSections[0].querySelector('h4');
        const p = detailSections[0].querySelector('p');
        if (h4) h4.textContent = culture.team_spirit.title;
        if (p) p.textContent = culture.team_spirit.content;
    }
    if (detailSections[1]) {
        const h4 = detailSections[1].querySelector('h4');
        const p = detailSections[1].querySelector('p');
        if (h4) h4.textContent = culture.innovation.title;
        if (p) p.textContent = culture.innovation.content;
    }
    if (detailSections[2]) {
        const h4 = detailSections[2].querySelector('h4');
        const p = detailSections[2].querySelector('p');
        if (h4) h4.textContent = culture.customer_focus.title;
        if (p) p.textContent = culture.customer_focus.content;
    }
}

// 更新资质认证
function updateQualifications(qualifications) {
    const qualSection = document.getElementById('qualifications');
    if (!qualSection) return;
    
    // 标题（About页面内容块中的 h3）
    const titleEl = qualSection.querySelector('.about-page-content h3');
    if (titleEl) titleEl.textContent = qualifications.title;
    
    // 证书网格（顺序：ISO9001、CNAS、高新、知识产权）
    const items = qualSection.querySelectorAll('.qualifications-grid .qualification-item');
    const certs = [qualifications.iso9001, qualifications.cnas, qualifications.high_tech, qualifications.ip_management];
    items.forEach((item, i) => {
        const cert = certs[i];
        if (!cert) return;
        const h4 = item.querySelector('h4');
        const p = item.querySelector('p');
        const dateEl = item.querySelector('.cert-date');
        const validityEl = item.querySelector('.cert-validity');
        if (h4) h4.textContent = cert.title;
        if (p) p.textContent = cert.content;
        if (dateEl) dateEl.textContent = cert.date;
        if (validityEl) validityEl.textContent = cert.validity;
    });
    
    // 质量承诺
    const qualityCommitment = qualSection.querySelector('.quality-commitment');
    if (qualityCommitment) {
        const qcTitle = qualityCommitment.querySelector('h4');
        const qcContent = qualityCommitment.querySelector('p');
        if (qcTitle) qcTitle.textContent = qualifications.quality_commitment.title;
        if (qcContent) qcContent.textContent = qualifications.quality_commitment.content;
    }
}

// 更新发展历程
function updateDevelopmentHistory(history) {
    const historySection = document.getElementById('development-history');
    if (!historySection) return;
    
    // 标题（About页面内容块中的 h3）
    const titleEl = historySection.querySelector('.about-page-content h3');
    if (titleEl) titleEl.textContent = history.title;
    
    const timelineItems = historySection.querySelectorAll('.timeline-item');
    history.timeline.forEach((item, index) => {
        const el = timelineItems[index];
        if (!el) return;
        const dateEl = el.querySelector('.timeline-date');
        const contentBox = el.querySelector('.timeline-content');
        const itemTitle = contentBox ? contentBox.querySelector('h4') : null;
        const content = contentBox ? contentBox.querySelector('p') : null;
        const details = el.querySelectorAll('.timeline-details span');
        
        if (dateEl) dateEl.textContent = item.date;
        if (itemTitle) itemTitle.textContent = item.title;
        if (content) content.textContent = item.content;
        
        item.details.forEach((detail, detailIndex) => {
            if (details[detailIndex]) details[detailIndex].textContent = detail;
        });
    });
}

// 更新加入宜欣页面
function updateCareersSection(careers) {
    const careersSection = document.querySelector('.careers-section');
    if (!careersSection) return;
    
    // 主标题和副标题位于 .section-header
    const header = careersSection.querySelector('.section-header');
    const title = header ? header.querySelector('.section-title') : null;
    const subtitle = header ? header.querySelector('.section-subtitle') : null;
    if (title) title.textContent = careers.title;
    if (subtitle) subtitle.textContent = careers.subtitle;
    
    // 人才理念
    updateTalentPhilosophy(careers.philosophy);
    
    // 职业发展体系
    updateCareerDevelopment(careers.career_development);
    
    // 招聘信息
    updateRecruitment(careers.recruitment);
    
    // 申请流程
    updateApplicationProcess(careers.application_process);
}

// 更新人才理念
function updateTalentPhilosophy(philosophy) {
    const philosophySection = document.querySelector('.careers-philosophy');
    if (!philosophySection) return;
    
    const titleEl = philosophySection.querySelector('h3');
    const contentEl = philosophySection.querySelector('.philosophy-text');
    
    if (titleEl) titleEl.textContent = philosophy.title;
    if (contentEl) contentEl.textContent = philosophy.content;
}

// 更新职业发展体系
function updateCareerDevelopment(development) {
    const developmentSection = document.querySelector('.career-development');
    if (!developmentSection) return;
    
    const title = developmentSection.querySelector('h3');
    if (title) title.textContent = development.title;
    
    const paths = developmentSection.querySelectorAll('.development-path');
    const technicalPath = paths[0];
    const managementPath = paths[1];
    
    // 技术通道
    if (technicalPath) {
        const trackTitle = technicalPath.querySelector('h4');
        if (trackTitle) trackTitle.textContent = development.technical.title;
        const levels = technicalPath.querySelectorAll('.path-levels .level');
        development.technical.levels.forEach((level, index) => {
            if (levels[index]) levels[index].textContent = level;
        });
    }
    
    // 管理通道
    if (managementPath) {
        const trackTitle = managementPath.querySelector('h4');
        if (trackTitle) trackTitle.textContent = development.management.title;
        const levels = managementPath.querySelectorAll('.path-levels .level');
        development.management.levels.forEach((level, index) => {
            if (levels[index]) levels[index].textContent = level;
        });
    }
}

// 更新招聘信息
function updateRecruitment(recruitment) {
    const recruitmentSection = document.querySelector('.recruitment-info');
    if (!recruitmentSection) return;
    
    const title = recruitmentSection.querySelector('h3');
    if (title) title.textContent = recruitment.title;
    
    // 获取或创建job-list容器
    let jobList = recruitmentSection.querySelector('.job-list');
    if (!jobList) {
        jobList = document.createElement('div');
        jobList.className = 'job-list';
        recruitmentSection.appendChild(jobList);
    }
    
    // 清空现有内容
    jobList.innerHTML = '';
    
    // 为每个职位创建职位项
    recruitment.positions.forEach((position, index) => {
        const jobItem = document.createElement('div');
        jobItem.className = 'job-item';
        
        // 创建职位基本信息（可点击展开/折叠）
        const jobHeader = document.createElement('div');
        jobHeader.className = 'job-header';
        
        const jobTitleContainer = document.createElement('div');
        jobTitleContainer.className = 'job-title-container';
        
        const jobTitle = document.createElement('h4');
        jobTitle.className = 'job-title';
        jobTitle.textContent = position.title;
        
        const salary = document.createElement('span');
        salary.className = 'job-salary';
        salary.textContent = `月薪：${position.salary}`;
        
        const toggleBtn = document.createElement('div');
        toggleBtn.className = 'job-toggle-btn';
        toggleBtn.innerHTML = '+';
        toggleBtn.addEventListener('click', function() {
            toggleJobDetails(jobItem, toggleBtn);
        });
        
        jobTitleContainer.appendChild(jobTitle);
        jobTitleContainer.appendChild(salary);
        jobTitleContainer.appendChild(toggleBtn);
        
        const jobMeta = document.createElement('div');
        jobMeta.className = 'job-meta';
        
        const location = document.createElement('span');
        location.className = 'job-location';
        location.textContent = `工作地点：${position.location}`;
        
        const experience = document.createElement('span');
        experience.className = 'job-experience';
        experience.textContent = `工作经验：${position.experience}`;
        
        const education = document.createElement('span');
        education.className = 'job-education';
        education.textContent = `学历要求：${position.education}`;
        
        jobMeta.appendChild(location);
        jobMeta.appendChild(experience);
        jobMeta.appendChild(education);
        
        jobHeader.appendChild(jobTitleContainer);
        jobHeader.appendChild(jobMeta);
        
        // 创建详细信息容器（默认折叠）
        const jobDetails = document.createElement('div');
        jobDetails.className = 'job-details';
        jobDetails.style.display = 'none';
        
        // 创建职位信息
        const jobInfo = document.createElement('div');
        jobInfo.className = 'job-info';
        
        const jobInfoTitle = document.createElement('h5');
        jobInfoTitle.textContent = position.job_info.title;
        
        const jobInfoContent = document.createElement('div');
        jobInfoContent.className = 'job-info-content';
        
        position.job_info.content.forEach(line => {
            const p = document.createElement('p');
            p.textContent = line;
            jobInfoContent.appendChild(p);
        });
        
        jobInfo.appendChild(jobInfoTitle);
        jobInfo.appendChild(jobInfoContent);
        
        // 创建任职要求
        const jobRequirements = document.createElement('div');
        jobRequirements.className = 'job-requirements';
        
        const jobRequirementsTitle = document.createElement('h5');
        jobRequirementsTitle.textContent = position.requirements.title;
        
        const jobRequirementsContent = document.createElement('div');
        jobRequirementsContent.className = 'job-requirements-content';
        
        position.requirements.content.forEach(line => {
            const p = document.createElement('p');
            p.textContent = line;
            jobRequirementsContent.appendChild(p);
        });
        
        jobRequirements.appendChild(jobRequirementsTitle);
        jobRequirements.appendChild(jobRequirementsContent);
        
        // 创建其他信息
        const jobFooter = document.createElement('div');
        jobFooter.className = 'job-footer';
        
        const category = document.createElement('span');
        category.className = 'job-category';
        category.textContent = `职能类别：${position.category}`;
        
        const keywords = document.createElement('span');
        keywords.className = 'job-keywords';
        keywords.textContent = `关键字：${position.keywords}`;
        
        const address = document.createElement('span');
        address.className = 'job-address';
        address.textContent = `上班地址：${position.address}`;
        
        jobFooter.appendChild(category);
        jobFooter.appendChild(keywords);
        jobFooter.appendChild(address);
        
        // 将详细信息添加到详细信息容器
        jobDetails.appendChild(jobInfo);
        jobDetails.appendChild(jobRequirements);
        jobDetails.appendChild(jobFooter);
        
        // 组装职位项
        jobItem.appendChild(jobHeader);
        jobItem.appendChild(jobDetails);
        
        // 添加到职位列表
        jobList.appendChild(jobItem);
    });
}

// 切换职位详情的展开/折叠状态
function toggleJobDetails(jobItem, toggleBtn) {
    const jobDetails = jobItem.querySelector('.job-details');
    if (jobDetails.style.display === 'none') {
        jobDetails.style.display = 'block';
        toggleBtn.innerHTML = '-';
        jobItem.classList.add('expanded');
    } else {
        jobDetails.style.display = 'none';
        toggleBtn.innerHTML = '+';
        jobItem.classList.remove('expanded');
    }
}

// 更新申请流程
function updateApplicationProcess(process) {
    const processSection = document.querySelector('.application-process');
    if (!processSection) return;
    
    const title = processSection.querySelector('h3');
    if (title) title.textContent = process.title;
    
    const stepItems = processSection.querySelectorAll('.process-steps .process-step');
    process.steps.forEach((step, index) => {
        const stepEl = stepItems[index];
        if (!stepEl) return;
        const contentBox = stepEl.querySelector('.step-content');
        const stepTitle = contentBox ? contentBox.querySelector('h4') : null;
        const stepDesc = contentBox ? contentBox.querySelector('p') : null;
        
        if (stepTitle) stepTitle.textContent = step.title;
        if (stepDesc) stepDesc.textContent = step.desc;
    });
}

// 更新新闻页面
function updateNewsSection(news) {
    const newsSection = document.querySelector('.news-section');
    if (!newsSection) return;
    
    // 更新主标题和副标题（位于 section-header 内）
    const title = newsSection.querySelector('.section-header .section-title');
    const subtitle = newsSection.querySelector('.section-header .section-subtitle');
    if (title) title.textContent = news.title;
    if (subtitle) subtitle.textContent = news.subtitle;
    
    // 更新新闻卡片内容
    const cards = newsSection.querySelectorAll('.news-card');
    news.articles.forEach((article, index) => {
        const card = cards[index];
        if (!card) return;
        const category = card.querySelector('.news-category');
        const articleTitle = card.querySelector('.news-title');
        const excerpt = card.querySelector('.news-excerpt');
        const date = card.querySelector('.news-date');
        const readMore = card.querySelector('.news-link');
        
        if (category) category.textContent = article.category;
        if (articleTitle) articleTitle.textContent = article.title;
        if (excerpt) excerpt.textContent = article.excerpt;
        if (date) date.textContent = article.date;
        if (readMore) readMore.textContent = news.read_more;
    });
    
    // 更新“查看更多”按钮
    const viewMoreBtn = newsSection.querySelector('.news-more .btn, .news-more a');
    if (viewMoreBtn) viewMoreBtn.textContent = news.view_more;
}

// 更新公司动态页面
function updateCompanyNewsSection(news) {
    const companyNewsSection = document.querySelector('.company-news-section');
    if (!companyNewsSection) return;
    
    // 更新主标题和副标题
    const title = companyNewsSection.querySelector('.section-header .section-title');
    const subtitle = companyNewsSection.querySelector('.section-header .section-subtitle');
    if (title) title.textContent = news.title;
    if (subtitle) subtitle.textContent = news.subtitle;
    
    // 更新英雄区域新闻
    const heroDate = companyNewsSection.querySelector('.news-hero-date');
    const heroTitle = companyNewsSection.querySelector('.news-hero-title');
    const heroDesc = companyNewsSection.querySelector('.news-hero-description');
    const heroCaption = companyNewsSection.querySelector('.image-caption');
    
    if (heroDate) heroDate.textContent = news.hero_date;
    if (heroTitle) heroTitle.textContent = news.hero_title;
    if (heroDesc) heroDesc.innerHTML = news.hero_description;
    if (heroCaption) heroCaption.textContent = news.hero_caption;
}

// 更新产品介绍页面
function updateProductsSection(products) {
    const productsSection = document.querySelector('.products-section');
    if (!productsSection) return;
    
    // 更新主标题和副标题
    const title = productsSection.querySelector('.section-header .section-title');
    const subtitle = productsSection.querySelector('.section-header .section-subtitle');
    if (title) title.textContent = products.title;
    if (subtitle) subtitle.textContent = products.subtitle;
}

// 更新质量目标和质量方针模块
function updateQualityGoalsSection(quality) {
    const qualitySection = document.querySelector('.about-page .culture-details');
    if (!qualitySection) return;
    
    const sections = qualitySection.querySelectorAll('.culture-section');
    if (sections.length >= 2) {
        // 质量目标
        const goalsTitle = sections[0].querySelector('h4');
        const goalsItems = sections[0].querySelectorAll('p');
        if (goalsTitle) goalsTitle.textContent = quality.goals_title;
        if (goalsItems[0]) goalsItems[0].textContent = quality.goals[0];
        if (goalsItems[1]) goalsItems[1].textContent = quality.goals[1];
        if (goalsItems[2]) goalsItems[2].textContent = quality.goals[2];
        if (goalsItems[3]) goalsItems[3].textContent = quality.goals[3];
        
        // 质量方针
        const policyTitle = sections[1].querySelector('h4');
        const policyContent = sections[1].querySelector('p');
        if (policyTitle) policyTitle.textContent = quality.policy_title;
        if (policyContent) policyContent.textContent = quality.policy;
    }
}

// 语言切换功能
function switchLanguage(lang) {
    console.log('切换语言到:', lang);
    
    if (lang === 'en') {
        // 更新页面标题
        document.title = 'Yixin Technology - Professional IC Packaging and Testing Services';
        updateContentToEnglish();
    } else {
        document.title = '宜欣科技 - 专业集成电路测试服务';
        updateContentToChinese();
    }
}

// 完整的中英文翻译数据
const translations = {
    zh: {
        // 页面标题和meta
        title: '宜欣科技 - 专业集成电路测试服务',
        description: '无锡市宜欣科技有限公司，专业提供集成电路芯片测试服务，独立第三方测试解决方案',
        
        // 导航菜单
        nav: {
            home: '',
            services: '解决方案',
            products: '产品介绍',
            news: '新闻中心',
            about: '关于宜欣',
            careers: '加入宜欣',
            contact: '联系我们',
            search_placeholder: '搜索...'
        },
        
        // 服务子菜单
        services_menu: {
            wafer_test: 'CP测试',
            final_test: 'FT测试',
            reliability_test: '可靠性实验',
            core_services: '核心服务'
        },
        
        // 新闻子菜单
        news_menu: {
            company_news: '公司动态',
            exhibition: '团建活动'
        },
        
        // 关于宜欣子菜单
        about_menu: {
            company_profile: '公司简介',
            corporate_culture: '企业文化',
            qualifications: '资质认证',
            development_history: '发展历程'
        },
        
        // 英雄区域
        hero: {
            slide1: {
                title: '专业集成电路测试服务',
                subtitle: '独立第三方封测服务，提供高效专业的一站式解决方案',
                btn1: '了解服务',
                btn2: '联系我们'
            },
            slide2: {
                title: '创新技术 品质保证',
                subtitle: '先进的测试设备，严格的质量控制，确保每一颗芯片的可靠性',
                btn1: '关于我们',
                btn2: '产品介绍'
            },
            slide3: {
                title: '全球合作 共创未来',
                subtitle: '与国际知名企业深度合作，打造世界级的封测服务平台',
                btn1: '合作伙伴',
                btn2: '最新动态'
            },
            slide4: {
                title: '绿色环保 可持续发展',
                subtitle: '采用环保工艺和清洁能源，致力于构建绿色智能制造体系',
                btn1: '可持续发展',
                btn2: '绿色技术'
            }
        },
        
        // 服务概览
        services_overview: {
            title: '核心服务',
            subtitle: '专业的集成电路测试服务，全方位保障产品质量',
            wafer_test: {
                title: 'CP测试',
                desc: '-55℃至200℃的晶圆级三温测试',
                link: '了解更多 →'
            },
            final_test: {
                title: 'FT测试',
                desc: '-55℃至175℃的车规级三温测试',
                link: '了解更多 →'
            },
            reliability_test: {
                title: '可靠性实验',
                desc: '严格的可靠性测试，确保产品长期稳定运行',
                link: '了解更多 →'
            }
        },

        // 联系我们
        contact: {
            title: '联系我们',
            subtitle: '欢迎咨询我们的封测业务',
            company_info: {
                title: '江苏测试中心',
                name: '无锡市宜欣科技有限公司',
                address: '江苏省无锡市宜兴市经济技术开发区光电子产业园5幢102',
                phone: '0510-80710076',
                email: 'liutang@wxyxkj.com.cn'
            },
            second_center: {
                title: '浙江测试中心',
                name: '宜欣科技（嘉善）有限公司',
                address: '浙江省嘉兴市嘉善县惠民街道晋吉路88号翠展微电子6幢101',
                phone: '0510-80710076',
                email: 'liutang@wxyxkj.com.cn'
            },
            service_centers: {
                title: '服务中心',
                wuxi: {
                    title: '无锡宜兴测试中心',
                    address: '江苏省无锡市宜兴市经济开发区光电子产业园5幢102',
                    services: '主要服务：晶圆测试、芯片成品测试、可靠性实验'
                },
                jiaxing: {
                    title: '无锡宜兴测试中心',
                    address: '江苏省无锡市宜兴市经济开发区光电子产业园5幢102',
                    services: '主要服务：晶圆测试、芯片成品测试、可靠性实验'
                }
            },
            form: {
                title: '在线咨询',
                name: '姓名',
                company: '公司名称',
                phone: '联系电话',
                email: '电子邮箱',
                service: '咨询服务',
                service_options: {
                    placeholder: '请选择服务类型',
                    wafer_test: '晶圆测试',
                    final_test: '芯片成品测试',
                    reliability: '可靠性实验',
                    other: '其他服务'
                },
                message: '详细需求',
                message_placeholder: '请详细描述您的需求...',
                submit: '提交咨询'
            }
        },
        
        // 详细服务页面
        detailed_services: {
            title: '解决方案',
            subtitle: '专业的集成电路测试服务，全方位保障产品质量',
            
            wafer_test: {
                title: 'CP测试',
                subtitle: '-55℃至200℃的晶圆级三温测试',
                overview: {
                    title: '服务概述',
                    content: '晶圆测试是集成电路制造过程中的关键环节，通过对晶圆上的芯片进行电性能测试，筛选出合格的芯片，提高产品质量。'
                },
                specs: {
                    title: '技术规格',
                    items: [
                        '支持4英寸到12英寸晶圆测试',
                        '测试精度：±0.1%',
                        '测试温度范围：-40°C至+150°C',
                        '支持多种类型'
                    ]
                },
                process: {
                    title: '测试流程',
                    items: [
                        '晶圆接收与检查',
                        '测试程序加载',
                        '电性能测试执行',
                        '数据分析与报告',
                        '合格芯片标记'
                    ]
                },
                applications: {
                    title: '应用领域',
                    content: '适用于模拟芯片、数字芯片、混合信号芯片、功率芯片等各类集成电路的晶圆级测试。'
                },
                hero_pages: [
                    { title: 'TEL探针机', description: 'Room/Hot/Cold-55~200℃', features: ['8~12寸', 'CP'], image_alt: 'TEL探针机' },
                    { title: 'TSK探针机', description: 'Room/Hot/Cold-55~200℃', features: ['8~12寸', 'CP'], image_alt: 'TSK探针机' },
                    { title: 'Chang Chuan探针机', description: 'Room/Hot/Cold-55~200℃/Room~150℃', features: ['8~12寸', 'CP'], image_alt: 'Chang Chuan探针机' },
                    { title: 'SIDEA探针机', description: 'Room/Hot/Cold-55~200℃', features: ['8~12寸', 'CP'], image_alt: 'SIDEA探针机' }
                ]
            },
            
            final_test: {
                title: 'FT测试',
                subtitle: '-55℃至175℃的车规级三温测试',
                test_range: {
                    title: '测试范围',
                    items: [
                        '功能测试：验证芯片功能完整性',
                        '参数测试：检测电气参数是否符合规格',
                        '时序测试：验证信号时序特性',
                        '功耗测试：测量静态和动态功耗'
                    ]
                },
                equipment: {
                    title: '测试设备',
                    content: '配备国际先进的自动测试设备(ATE)，支持高速、高精度测试，确保测试结果的准确性和一致性。'
                },
                process: {
                    title: '服务流程',
                    items: [
                        '产品接收与分类',
                        '测试程序开发/验证',
                        '批量测试执行',
                        '数据统计分析',
                        '产品分级包装'
                    ]
                },
                quality: {
                    title: '质量标准',
                    content: '严格按照国际标准执行测试，提供详细的测试报告和数据分析，确保产品质量符合客户要求。'
                },
                hero_pages: [
                    { title: '平移式三温分选机', description: 'Room/Hot/Cold -55~175℃Tj', features: ['DFN2X2~40X40,QFP,LGA,BGA,SOP,MSOP,TSSOP系列', 'FT-PNP、Tray in、Tray out、Bowl in、Tray and Bowl out、Tube in、Tube out'], image_alt: '平移式三温分选机' },
                    { title: '转盘式测编一体机', description: 'Room', features: ['QFN1X1~QFN8X8,DFN,SOP,SOT', 'FT-Turret、Bowl in、Tray and Bowl out'], image_alt: '转盘式测编一体机' },
                    { title: '重力式测编一体机', description: 'Room', features: ['TSSOP系列', 'FT-Gravity、Bowl in、Tray and Bowl out'], image_alt: '重力式测编一体机' },
                    { title: '平移式托盘光检编带机', description: 'Room', features: ['QFN3X3~40X40 QFP系列,LGA,BGA系列,SOP系列', 'LS、Tray in、Tray out'], image_alt: '平移式托盘光检编带机' }
                ]
            },
            
            reliability_test: {
                title: '可靠性实验',
                subtitle: '严格的可靠性测试，确保产品长期稳定运行',
                principle: {
                    title: '测试原理',
                    content: '通过模拟产品在实际使用环境中可能遇到的各种应力条件，评估产品的可靠性和使用寿命。'
                },
                conditions: {
                    title: '测试条件',
                    items: [
                        '高温老化：85°C至150°C',
                        '温度循环：-40°C至+125°C',
                        '湿度测试：85%RH/85°C',
                        '电压应力测试'
                    ]
                },
                cycle: {
                    title: '测试周期',
                    content: '根据产品类型和客户要求，测试周期从数小时到数千小时不等，提供灵活的测试方案。'
                },
                analysis: {
                    title: '可靠性分析',
                    content: '提供失效率分析、寿命预测、可靠性评估报告，帮助客户优化产品设计和制造工艺。'
                },
                hero_pages: [
                    { title: '无铅焊接热风回流焊机', description: '密封性表面贴装元器件可靠性试验的前预处理', features: ['室温~300℃'], image_alt: 'HTOL高温工作寿命' },
                    { title: 'C-SAM', description: '密封性表面贴装元器件可靠性试验的前预处理', features: [], image_alt: '温度循环（TC）' },
                    { title: '高加速寿命试验箱', description: '加速抗潮性-无偏高加速应力试验', features: ['110.0~140.0℃（在85%RH时）'], image_alt: '高温存储（HTS）' },
                    { title: '高低温湿热试验箱', description: '密封性表面贴装元器件可靠性试验的前预处理', features: ['-70~150℃/25~98%RH'], image_alt: 'HAST高加速湿热寿命' },
                    { title: '温度冲击试验箱', description: '温度循环试验', features: ['高温室温度范围：60℃~220℃ 低温室温度范围：-80℃~70℃'], image_alt: 'THB湿热偏置' },
                    { title: '高温试验箱', description: '高温贮存寿命', features: ['环境温度20℃~200℃'], image_alt: 'LTS低温存储' }
                ]
            }
        },
        
        // 关于宜欣模块
        about: {
            title: '关于宜欣',
            subtitle: '专业的集成电路封测服务提供商',
            nav_buttons: {
                company_profile: '公司简介',
                corporate_culture: '企业文化',
                qualifications: '资质认证',
                development_history: '发展历程'
            },
            
            company_profile: {
                title: '公司简介',
                intro: '无锡市宜欣科技有限公司成立于2022年5月17日，是一家专业从事集成电路芯片测试的半导体高新技术企业。公司致力于为客户提供独立第三方集成电路封测服务，包括技术服务、技术开发、技术咨询、技术交流、技术转让和技术推广等全方位服务。',
                description: '公司总部位于江苏省无锡市宜兴市经济技术开发区光电子产业园，在无锡宜兴设有测试中心，形成了完整的服务网络布局。我们拥有先进的封测设备和专业的技术团队，为客户提供高效、可靠的封测解决方案。',
                stats: {
                    founded: { label: '成立年份', value: '2022' },
                    centers: { label: '服务中心', value: '2+' }
                },
                services: {
                    title: '主营业务',
                    wafer_test: { title: 'CP测试', desc: '-55℃至200℃的晶圆级三温测试' },
                    final_test: { title: 'FT测试', desc: '-55℃至175℃的车规级三温测试' },
                    other: { title: '可靠性实验', desc: '严格的可靠性测试，确保产品长期稳定运行' },
                    reliability_test: { title: '可靠性实验', desc: '严格的可靠性验证' }
                }
            },
            
            corporate_culture: {
                title: '企业文化',
                mission: {
                    title: '企业使命',
                    content: '我们将与产业链上下游一起成长，成长为国内车规级汽车芯片测试标杆企业。'
                },
                vision: {
                    title: '企业愿景',
                    content: '我们致力于成为世界级车规芯片测试企业。'
                },
                values: {
                    title: '核心价值观',
                    content: '以人为本、客户至上、务实创新、合作共赢。'
                },
                philosophy: {
                    title: '经营理念',
                    content: '质量第一，客户至上，持续改进，追求卓越。为客户创造价值，为员工创造机会，为社会创造财富。'
                },
                team_spirit: {
                    title: '团队精神',
                    content: '我们倡导团队合作，相信集体智慧的力量。每个团队成员都是不可或缺的一部分，我们共同努力，追求卓越的服务质量。'
                },
                innovation: {
                    title: '创新文化',
                    content: '创新是我们发展的动力源泉。我们鼓励员工勇于尝试新技术、新方法，不断提升服务水平和技术能力。'
                },
                customer_focus: {
                    title: '客户导向',
                    content: '客户的成功就是我们的成功。我们始终以客户需求为导向，提供个性化的解决方案，与客户共同成长。'
                }
            },
            
            qualifications: {
                title: '资质认证',
                iso9001: {
                    title: '有害物质过程控制管理体系QC080000认证',
                    content: '通过有害物质过程控制管理体系认证，确保产品符合环保要求和国际标准。',
                    date: '认证时间：2023年9月',
                    validity: ''
                },
                cnas: {
                    title: '两化融合管理体系评定证书',
                    content: '通过两化融合管理体系评定，实现信息化与工业化深度融合发展。',
                    date: '认证时间：2023年10月',
                    validity: ''
                },
                high_tech: {
                    title: '环境管理体系ISO 14001认证',
                    content: '通过环境管理体系认证，建立完善的环境保护和可持续发展管理体系。',
                    date: '认证时间：2023年10月',
                    validity: ''
                },
                ip_management: {
                    title: '职业健康安全管理体系ISO 45001认证',
                    content: '通过职业健康安全管理体系认证，保障员工健康安全和工作环境。',
                    date: '认证时间：2023年10月',
                    validity: ''
                },
                quality_commitment: {
                    title: '质量承诺',
                    content: '我们严格按照国际标准执行质量管理，确保每一项服务都达到最高标准。通过持续的质量改进和创新，为客户提供可靠、高效的封测服务。'
                }
            },
            
            development_history: {
                title: '发展历程',
                timeline: [
                    {
                        date: '2022年5月',
                        title: '公司成立',
                        content: '无锡市宜欣科技有限公司正式成立，注册资本1000万元，专注集成电路封测服务。',
                        details: ['确立公司发展战略', '组建核心团队', '制定业务规划']
                    },
                    {
                        date: '2022年8月',
                        title: '测试中心项目开工建设',
                        content: '引进国际先进的测试设备，建立专业的测试实验室，具备晶圆测试和成品测试能力。',
                        details: ['采购先进测试设备', '建设标准化实验室', '培训技术团队']
                    },
                    {
                        date: '2022年12月',
                        title: '无锡测试中心量产',
                        content: '成功服务首批客户，获得客户高度认可，建立良好的市场口碑。',
                        details: ['完成首批订单', '建立客户关系', '优化服务流程']
                    },
                    {
                        date: '2023年9月',
                        title: '有害物质过程控制管理体系QC0 80000认证',
                        content: '在无锡宜兴扩展测试中心，业务范围进一步扩大，服务能力得到提升。',
                        details: ['扩大测试中心规模', '扩大服务范围', '增强服务能力']
                    },
                    {
                        date: '2023年10月',
                        title: '两化融合管理体系认证',
                        content: '计划进一步扩大服务规模，引进更多先进设备，提升技术水平，成为行业领先企业。',
                        details: ['技术升级改造', '市场拓展计划', '人才队伍建设']
                    }
                ]
            }
        },
        
        // 加入宜欣模块
        careers: {
            title: '加入宜欣',
            subtitle: '与我们一起成长，共创美好未来',
            
            philosophy: {
                title: '人才理念',
                content: '人才是宜欣科技最宝贵的财富。我们相信每个人都有无限的潜能，尊重个体差异、激发员工潜能、让每个人才都能与企业共同成长的高效专业团队。',
                values: [
                    { title: '以人为本', desc: '尊重每一位员工，关注员工的职业发展和个人成长' },
                    { title: '共同成长', desc: '与公司共同发展，实现个人价值与企业价值的统一' },
                    { title: '创新驱动', desc: '鼓励创新思维，支持员工在工作中发挥创造力' }
                ]
            },
            
            career_development: {
                title: '职业发展体系',
                technical: {
                    title: '技术发展通道',
                    levels: ['技术员', '工程师', '高级工程师', '技术专家', '首席技术官']
                },
                management: {
                    title: '管理发展通道',
                    levels: ['专员', '主管', '经理', '总监', '副总经理']
                }
            },
            
            recruitment: {
                title: '招聘信息',
                positions: [
                    {
                        title: '厂务工程师',
                        location: '无锡-宜兴市',
                        experience: '5-7年',
                        education: '大专及以上',
                        salary: '8k-15k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1.厂务系统运维管理',
                                '1.1负责厂务基础设施（电力、超纯水、气体/化学品供应、HVAC、废气/废水处理系统等）的日常运行、维护及优化。',
                                '1.2.制定并执行设备巡检计划，确保系统稳定性和可靠性，保障晶圆生产环境（如洁净室温湿度、颗粒物控制）达标。',
                                '快速响应设备故障，主导故障排查、修复及根本原因分析（RCA），降低停机风险。',
                                '2.安全与合规管理',
                                '2.1确保厂务系统符合EHS（环境、健康、安全）规范，包括危化品存储/使用、废水排放、消防系统等。',
                                '2.2主导厂区节能降耗项目，推动绿色工厂建设，降低能耗与碳排放。',
                                '2.3配合政府监管检查，完成相关认证及文件申报（如ISO 14001、ISO 45001）。',
                                '3.新建/扩建项目支持',
                                '3.1参与新厂建设或产线扩容项目，负责厂务系统规划、设备选型、安装调试及验收。',
                                '3.2审核工程图纸（如PID图、电气布线图），协调供应商与施工方确保技术指标达标。',
                                '应急管理',
                                '3.3制定厂务系统应急预案（如停电、气体泄漏、火灾），组织演练并持续优化响应流程。'
                            ]
                        },
                        requirements: {
                            title: '任职要求',
                            content: [
                                '教育背景',
                                '本科及以上学历，电气工程、机械工程、环境工程、自动化等相关专业。',
                                '',
                                '经验与技能',
                                '1.3年以上半导体/集成电路行业厂务工作经验，熟悉Fab厂务系统架构及关键设备（如超纯水系统、SCRUBBER、冷水机组）。',
                                '2.精通PLC/SCADA系统操作，具备基础编程能力者优先。',
                                '3.熟悉半导体行业标准（SEMI标准）及国内环保法规。',
                                '4.持有高压电工证、注册安全工程师、洁净室管理认证等资质者优先。',
                                '',
                                '核心能力',
                                '5.具备数据敏感度，能通过数据分析（如能耗、设备OEE）提出优化方案。',
                                '6.抗压能力强，适应24小时轮班制及紧急事件处理。',
                                '7.优秀的多部门协作能力，能与生产、研发、EHS部门高效沟通。',
                                '',
                                '年龄要求：28-45岁'
                            ]
                        },
                        category: '厂务',
                        keywords: '暖通、电工、空调、电气、电力、消防、废水、机电、特气',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: 'CIM系统全栈开发工程师/Java开发工程师(J10312)',
                        location: '无锡-宜兴市',
                        experience: '5年以上',
                        education: '本科及以上',
                        salary: '15k-30k',
                        job_info: {
                            title: '工作职责',
                            content: [
                                '1. 架构与选型：CIM 总体架构（EAP/MES/接口网关/数据中台）设计，技术栈与组件选型，编码规范与 CI/CD。',
                                '2. 设备接入：基于 SECS/GEM、Modbus/TCP、OPC UA/串口等协议实现设备接入与状态采集，建立统一设备抽象与驱动管理。',
                                '3. 业务功能：工单/批次/在制品（WIP）管理，条码与防呆防混，配方/程序管理，异常拦截与处置，测试/实验室设备指令协同（含 TCC/Test Cell）。',
                                '4. 数据与可视：实时数据管道与消息总线，时序/OLAP 存储与报表，OEE/SPC/FDC/告警中心与看板。',
                                '5. 稳定性与安全：高可用/容灾/灰度发布/监控告警/日志追踪，权限与审计，现场应急与故障定位。',
                                '6. 集成对接：与现有ERP/OA系统的接口集成与双向校验。',
                                '7. 现场推进：与工艺/设备/品质/测试团队需求澄清，试产导入，撰写 SOP 与培训。',
                                '8. 文档与交付：需求、设计、接口、测试与运维文档沉淀；按里程碑交付。'
                            ]
                        },
                        requirements: {
                            title: '任职资格',
                            content: [
                                '1. 基础：本科及以上，计算机/自动化/电子等相关专业；3-8 年工控/制造 IT/MES/CIM 开发经验。',
                                '2. 技术栈（必须）：Java（Spring Boot/Cloud），Python（工具脚本/协议调试），SQL（MySQL/PostgreSQL/SQLServer），缓存（Redis），消息中间件（Kafka/RabbitMQ），REST/WebSocket，前端（Vue3 + TypeScript/Element Plus 或 Ant Design Vue），Linux/Windows 部署与脚本。',
                                '3. 设备与通讯：熟悉 SECS/GEM，了解 Modbus/OPC UA/串口；具多品牌设备接入与指令冲突处理经验。',
                                '4. 工业场景：有半导体测试/汽车电子相关系统实施经验；能阅读设备英文手册。',
                                '5. 软技能：良好沟通与推进力，结果导向，能在产线节奏下快速定位与解决问题，接受必要的现场支持/On-call。'
                            ]
                        },
                        category: 'java',
                        keywords: 'C++、C、Java、有前端经验/技能',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: '工艺工程师/PE工程师',
                        location: '嘉兴-嘉善县',
                        experience: '3年及以上',
                        education: '大专及以上',
                        salary: '10k-20k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1. 负责MOLD及Plasma站点工艺支持，维持生产线正常运行；',
                                '2. 工艺流程优化，编写与MD及MD相关站点的制程文件，包括FEMA、WI、SOP等；',
                                '3. 处理产品/设备异常，输出问题分析，异常处理报告；',
                                '3. 良率提供，跟踪并优化生产过程中不良并整理；',
                                '4. 新品&新材料导入时的品质问题评估及各类DOE拉偏验证。'
                            ]
                        },
                        requirements: {
                            title: '任职资格',
                            content: [
                                '1. 本科或以上学历；',
                                '2. 3年以上MD PE工作经验，熟悉注塑工艺流程和设备(T-mold,C-mold)，会YPM1180熟悉QFN流程的优先；',
                                '3. 能够独立完成品质改善、效率提升、材料评估等工程项目；',
                                '4. 优秀的工程逻辑思维，良好的抗压能力，优秀的执行力和报告能力；'
                            ]
                        },
                        category: '半导体工艺工程师',
                        keywords: 'WD、PE、塑封',
                        address: '惠民街道晋吉路88号6号厂房1楼1层'
                    },
                    {
                        title: 'PQE工程师/过程质量工程师',
                        location: '无锡-宜兴市',
                        experience: '2年及以上',
                        education: '大专及以上',
                        salary: '7k-12k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1 过程监视和处置',
                                '1.1 负责各个班次的质量检查结果的确认，质量数据的SPC统计',
                                '1.2 负责对现象发现的可疑品进行判定',
                                '2 不合格品的管控',
                                '2.1 负责不合格的临时处置（隔离，遏制，加严和挽回计划）',
                                '2.2 参与不合格品处置的评审',
                                '2.3 负责不合格原因的调查分析并进行责任划分',
                                '2.4 负责内部质量异常的跟踪关闭和客诉问题点的跟踪、验证和关闭',
                                '3 量产中变更管理',
                                '3.1 参与量产过程中供应商、内部、顾客要求的变更的评审工作',
                                '3.2 负责量产中变更的跟踪和验证',
                                '3.3 协助量产变更验证合格后，提交顾客PPAP的修订，现场文件的更新',
                                '3.4 协助生产进行现场4M变化点和变更后可追溯性的管理',
                                '4 顾客要求的导入',
                                '4.1 参与顾客要求的识别和评审',
                                '4.2 协同QMS，根据现场质量管控的实际情况，修订符合顾客要求的文件和表单',
                                '4.3 协同QMS，做顾客审核前的准备（顾客特殊/特定要求）',
                                '5 检验标准的制定和执行',
                                '5.1 按照潜在失效模式影响及分析结果制定QC检验标准',
                                '5.2 负责定期开展QC能力考核/作业观察，保障QC的执行力'
                            ]
                        },
                        requirements: {
                            title: '任职资格',
                            content: [
                                '1. 大专及以上学历，质量工程、机械、电子等相关专业优先',
                                '2. 2年以上质量工程师相关工作经验，熟悉半导体测试行业优先',
                                '3. 熟悉IATF16949质量管理体系，了解PPAP、APQP、FMEA、SPC、MSA五大工具',
                                '4. 具备良好的沟通协调能力和问题分析解决能力',
                                '5. 工作认真负责，具有较强的执行力和团队合作精神'
                            ]
                        },
                        category: '质量工程师',
                        keywords: 'IATF16949、品质控制（QC）、品质管理（QE）、管理、ppap、质量检查、质量管控、客诉、变更管理、调查分析、spc统计、过程监视、责任划分',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: '测试设备工程师（分选机）',
                        location: '无锡-宜兴市',
                        experience: '2年及以上',
                        education: '大专及以上',
                        salary: '8k-15k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1. 新设备技术规范定义，接收，改善，验收，保证设备满足安全，运行，品质要求；',
                                '2. 设备运行指标MUBA,MTBA,UPH跟踪，分析及改善，持续改善设备质量，提升设备运行效率，提高设备运行稳定性；',
                                '3. 设备WI,Setup,PE,FMEA,EHS文件建立和维护，用文件指导工作；',
                                '4. 围绕备件耗材周转率，降低维护成本，提升使用寿命和Contactor运行良率和稳定性；',
                                '5. 灵活动态的调整班组，团队成员工作内容和安排，建立阶梯型，成长型的梯队建设制度；',
                                '6. 具备较强的价值创造思维和能力，始终以设备安全，品质，运行为工作目标和工作价值开展持续的改善改进；',
                                '7. 具备分析，改善报告的思路和框架，围绕可执行，可评价，可输出开展专项；',
                                '8. 具有较强的工作规划，计划和持续推进思维，持续有CIP项目并围绕PDCA进行推进。'
                            ]
                        },
                        requirements: {
                            title: '职位要求',
                            content: [
                                '1. 电气，机电，机械，自动化相关专业毕业的大专及以上学历；集成电路芯片测试设备维护工作经验二年以上者优先；',
                                '2. 具备一定的电气，机械，模拟电路基础知识；具备三温的 平移式分选机，重力式分选机，转盘式分选机，重力/平移式引脚检测机，探针台相关经验者优先；',
                                '3. 了解成测/终测作业流程；',
                                '4. 具备良好的沟通协调能力，敬畏岗位，有以工厂运营为己任的意识。',
                                '5. 12小时白班岗位'
                            ]
                        },
                        category: '机械设备工程师',
                        keywords: '设备调试设备操作设备保养/维修检测设备自动化设备',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: '厂务技术员/电工/厂务领班/电工领班',
                        location: '无锡-宜兴市',
                        experience: '1年及以上',
                        education: '中技/中专',
                        salary: '6k-9k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1. 负责设施（如电力系统配电房、空调系统、消防系统、环保设施等）运行操作、日常巡检、运行数据记录、预防性维护保养等工作。',
                                '2. 对于电力的倒闸操作、冷水机组的启停的常规操作能熟练进行。',
                                '3. 按照维护计划做好维护和维修工作，接到维修申请后及时开展维修作业。',
                                '4. 保证厂务设施运行正常，对于无法处理的问题及时汇报，并做好相应的应急措施。',
                                '5. 每个月的能源数据做记录。'
                            ]
                        },
                        requirements: {
                            title: '任职要求',
                            content: [
                                '1. 中专及以上学历，年龄20到45之间。',
                                '2. 具有高压电工证（进网作业）和低压维修作业证，有压力容器操作证和建筑物消防员证优先。',
                                '3. 有1年的工厂厂务设施运维经验、水电安装维修的工作经验。',
                                '4. 具备基础的office和excel',
                                '5. 需要倒班'
                            ]
                        },
                        age_requirement: '20-45岁',
                        category: '厂务',
                        keywords: '暖通、机电、废水、电工、空调、消防、电力、电气、特气',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: '仓库管理员',
                        location: '无锡-宜兴市',
                        experience: '2年及以上',
                        education: '中技/中专',
                        salary: '5k-7k',
                        job_info: {
                            title: '岗位职责',
                            content: [
                                '1.负责对产品，辅料等物资的核对验收，入库，分发，出库等实物操作和系统记录操作。',
                                '2.负责物资的日常管理，确保账实相符，定期盘点，定期做报表。',
                                '3.随时掌握各类物品的库存状态，及时反馈短缺物资，保证物资的及时供应和周转，充分发挥周转效率。',
                                '4.保持库房的整齐美观，使物资分类排列，存放整齐，数量准确，满足6S管理要求。',
                                '5.协助安全管理工作，检查库房的防火、防盗设施，及时堵塞漏洞。',
                                '6.完成领导交办的其它工作。'
                            ]
                        },
                        requirements: {
                            title: '岗位要求',
                            content: [
                                '1.中专及以上学历，2年及以上仓库管理经验；',
                                '2.能适应上四休二（两白两夜）工作制度；',
                                '3.身体健康，能承担一定的体力工作。',
                                '4.熟悉办公软件，尤其是 excel 表格；',
                                '5.有电子类产品仓库管理经验者优先；',
                                '6.做事有条理细心，踏实肯干、为人勤快、责任心强，诚实严谨。'
                            ]
                        },
                        category: '仓库管理员',
                        keywords: '配货、送货、样品管理、仓管、入库、出库',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: '测试设备工程师（测试机）',
                        location: '无锡-宜兴市',
                        experience: '1年及以上',
                        education: '本科',
                        salary: '8k-15k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1.新设备技术规范定义，接收，改善，验收，保证设备满足安全，运行，品质要求；',
                                '2.建立健全设备PM,CAL,板卡维护WI及SOP，建议完善的实物和信息流跟踪机制；',
                                '3.具备基础的依据测试程序/规范/测试项目快递定位硬件问题的分析能力；',
                                '4.针对板卡维护维修，建立行之有效的成本和周转率控制机制；',
                                '5.针对设备稳定性，持续有CIP项目并开展具有可操作可执行可评价的改善改进；',
                                '6.围绕测试及其配套测试方案持续开展完善，可靠的安全防护和质量防呆措施，以安全，品质，效率为宗旨持续开展项目改善；',
                                '7.协同生产，工程部门围绕工厂指标开展工作；',
                                '8.灵活动态的调整班组，团队成员工作内容和安排，建立阶梯型，成长型的梯队建设制度。'
                            ]
                        },
                        requirements: {
                            title: '职位要求',
                            content: [
                                '1.电气，机电，机械，自动化相关专业毕业的本科及以上学历；集成电路芯片测试设备维护工作经验1年以上者优先；',
                                '2.熟悉ATE（ACCO，长川等）自动测试设备维护诊断，校准保养和改善项目者优先；',
                                '3.了解成测/终测作业流程；',
                                '4.具备良好的沟通协调能力，敬畏岗位，有以工厂运营为己任的意识。'
                            ]
                        },
                        category: '测试工程师',
                        keywords: '通信相关专业、测试工作经验、自动化测试经验、功能测试、性能测试',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: 'EHS经理(J10324)',
                        location: '衢州',
                        experience: '6年及以上',
                        education: '大专',
                        salary: '15k-30k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1. EHS管理体系与合规性\n\n建立、实施、维护并持续改进符合ISO 14001和ISO 45001标准的EHS管理体系。\n\n持续跟踪、解读并确保公司运营符合中国及地方性的EHS法律、法规及标准。\n\n组织并主导内部EHS审核、管理评审，并负责应对客户及第三方机构（如政府安监、环保部门）的外部审核。\n\n负责所有EHS相关的许可证申请、更新与维护（如排污许可证、危险废物经营许可等）。',
                                '2. 安全与健康管理\n\n领导开展全厂范围的危险源辨识、风险评估（如JHA）并制定有效控制措施。\n\n建立并监督执行高危作业许可制度（如受限空间、高处作业等）。\n\n负责化学品从采购、储存、使用到废弃的全生命周期安全管理。\n\n管理职业健康监护项目，包括但不限于职业病危害因素检测、员工职业健康体检及档案管理。\n\n负责特种设备（锅炉、压力容器、起重机等）的安全监督管理。',
                                '3. 环境管理\n\n监督工厂的"三废"管理：废水处理与排放、废气处理（特别是酸性、碱性、VOCs废气）、噪声控制。\n\n负责危险废物和一般工业固废的分类、储存、标识、处置及合规化管理。\n\n制定并实施节能减排方案，推动资源回收利用，降低公司环境足迹。\n\n准备并提交法定的环境监测报告和排污申报。',
                                '4. 应急准备与响应\n\n组织制定、更新和实施综合应急预案及专项应急预案（如化学品泄漏、火灾、特气泄漏等）。\n\n规划、组织并实施定期的应急响应演练，评估演练效果并持续改进。\n\n管理应急响应队伍和应急设施、设备（如消防系统、洗眼器、泄漏应急包等）。\n\n作为事故现场指挥或协调员，领导事故应急响应与调查。',
                                '5. 事故管理与调查\n\n建立并执行事故（包括未遂事故）报告、调查与分析流程。\n\n运用根本原因分析法主导重大事故的调查，制定并跟踪纠正与预防措施的执行。\n\n维护公司事故记录数据库，进行统计分析，提出前瞻性改进建议。',
                                '6. EHS培训与文化推广\n\n识别全公司各层级员工的EHS培训需求，制定年度培训计划。\n\n开发或引进EHS培训教材，并亲自或组织对新员工、承包商及关键岗位人员进行培训。\n\n策划并实施EHS宣传、主题活动（如安全月、世界环境日），积极推动全员安全文化建设。',
                                '7. 承包商与相关方管理\n\n建立并执行承包商EHS准入、培训、现场监督与绩效评估的管理流程。\n\n审核承包商施工方案中的EHS措施，并对高风险作业进行现场监督。'
                            ]
                        },
                        requirements: {
                            title: '任职资格',
                            content: [
                                '1. 学历与专业\n\n大专或以上学历，安全工程、环境工程、工业卫生、化学工程、机械工程等相关专业。',
                                '2. 工作经验\n\n至少8年以上制造业EHS管理工作经验，其中至少3年以上在半导体、集成电路、液晶面板或光伏等电子相关行业担任EHS经理或同等职位。\n\n有FAB厂EHS管理实战经验，熟悉半导体制造工艺流程及特有风险的优先考虑。',
                                '3. 知识与技能\n\n专业知识：\n\n精通中国EHS法律法规及标准体系。\n\n深刻理解半导体行业特有的EHS风险，如：特种气体（毒性、易燃性、腐蚀性气体）、化学品（酸碱、溶剂）、电气安全、电离辐射（如X光机）、激光安全、洁净室安全等。\n\n熟悉废水处理、废气洗涤、纯水系统等厂务设施相关的EHS要求。'
                            ]
                        },
                        category: 'EHS安全经理/主管',
                        address: '衢州经济开发区'
                    },
                    {
                        title: '过程检验员(J10276)',
                        location: '无锡-宜兴市',
                        experience: '1年及以上',
                        education: '中技/中专',
                        salary: '6k-8k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1 生产放行和过程检查\n1.1 负责设备调机后的QA test、GU等确认和放行工作\n1.2 负责生产过程中的定期良率确认和员工行为监察\n1.3 负责发现不合格时的临时处置（汇报PQE，隔离，标识，通知相关部门）\n1.4 协助生产领班对现场4M变化点进行确认',
                                '2 外观检验和成品包装标识确认\n2.1 负责生产外观全检后的外观抽检工作\n2.2 负责成品包装内容和标识张贴的全检工作\n2.3 负责发现不合格时的临时处置（汇报PQE，隔离，标识，通知相关部门）',
                                '3 上级安排的其他事务'
                            ]
                        },
                        requirements: {
                            title: '任职资格',
                            content: [
                                '1、理解5W2H原则，明白升级汇报的正确方式',
                                '2、理解发现不良时临时处置（隔离、标识、遏制、加严检验）的要求',
                                '3、了解芯片外观不良的主要模式',
                                '4、能够使用Excel绘制柱状图、饼图进行统计，使用柏拉图和趋势图对质量状况进行分析',
                                '5、了解基础的SPC知识，了解Cpk和Ppk相关知识'
                            ]
                        },
                        category: '质检员QC',
                        keywords: '做六休一制程检验（IPQC）来料检验（IQC）',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: 'SQE/DQE工程师(J10274)',
                        location: '无锡-宜兴市',
                        experience: '5年及以上',
                        education: '大专',
                        salary: '8k-16k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1 供应商管理\n1.1 负责供应商准入审核和问题点关闭（A/B类供应商）\n1.2 负责供应商批量供货的文件和现场确认和批准（A/B类供应商）\n1.3 负责供应商变更的风险识别和验证确认，对供应商变更后的文件和现场进行确认并初步批准\n1.4 负责供应商来料异常的问题点关闭（8D报告）\n1.5 负责供应商年度审核和质量异常追加的审核（QMS audit/ process audit/product audit）\n1.6 负责供应商质量体系开发的辅导工作，协助供应商质量提升并达到设定的QMS开发水平',
                                '2 新项目导入（汽车）\n2.1 负责按顾客要求的PPAP等级进行新项目导入的质量策划、验证、确认和PPAP（质量相关）文件的编写\n2.2 参与新项目导入和可行性分析、过程流程确认、FMEA编制、CP编制\n2.3 负责新项目导入的测量系统分析（人员和机台）确认\n2.4 负责新项目验收的初始过程能力确认和试生产确认\n2.5 负责供应商来料、生产放行、过程控制、外观检查、包装确认、发货确认的文件和记录编写',
                                '3 上级安排的其他事务'
                            ]
                        },
                        requirements: {
                            title: '任职资格',
                            content: [
                                '1、熟悉IATF 16949、VDA6.3和VDA6.5标准要求，并获得相应的二方或三方审核员资质',
                                '2、熟悉供应商制程方法和过程管控方式',
                                '3、熟悉汽车质量五大核心工具并能够熟练运用',
                                '4、熟悉AIAG或VDA 8D相关要求，并熟练应用于问题关闭和再发防止',
                                '5、熟练使用5W和鱼骨图进行问题和不符合的分析和关闭',
                                '6、熟悉半导体芯片封测的主要失效模式和潜在失效原因',
                                '7、熟悉半导体芯片封测的各类制程方法、业内通用标准/规范和关键控制点',
                                '8、熟练使用乌龟图对管理策划、过程开发和产品制造过程进行策划和分析，并主导内部审核',
                                '9、理解审核技巧、冲突管理和应审方法，并能够运用于审核和应审过程中',
                                '10、经历过TUV/SGS/BSI等国际认证机构的三方审核，使用过IATF NC CARA官方工具进行不符合项关闭尤佳',
                                '11、理解或接受过华为、小米等消费电子类客户；美系、德系、日系汽车类客户的审核，熟悉其管控要求和顾客特殊要的尤佳，（华为、比亚迪、长安优先）',
                                '12、有项目管理经验的可优先考虑'
                            ]
                        },
                        category: '质量工程师',
                        keywords: 'IATF16949',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: '生产作业员/操作工/普工',
                        location: '无锡-宜兴市',
                        experience: '在校生/应届生',
                        education: '初中及以下',
                        salary: '5k-9k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1. 严格按照操作规程和指导书，在没有任何质量问题的情况下，及时完成产量目标',
                                '2. 操作所属区域的所有生产设备（如分选机，测试机等）',
                                '3. 执行车间6S',
                                '4. 执行日常事务并正确记录数据',
                                '5. 有责任心，完成领导安排的其他任务'
                            ]
                        },
                        requirements: {
                            title: '职位要求',
                            content: [
                                '1. 初中学历的毕业生、实习生相关工作者优先（表现优秀者，内部可提升为班组生产值班长，技术员等岗位）',
                                '2. 服从工作和上一级组织安排，具有较强的执行力',
                                '3. 能适应上倒班工作制度',
                                '4. 测试或生产相关经验，（有芯片终测或晶圆测试经验者优先）',
                                '5. 良好的沟通能力和问题解决能力',
                                '年龄要求：30岁以下'
                            ]
                        },
                        category: '普工/操作工',
                        keywords: '包装、配件、汽车、操作工、质检、品检、半导体、测试',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: '设备技术员',
                        location: '无锡-宜兴市',
                        experience: '在校生/应届生',
                        education: '大专',
                        salary: '5k-10k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1. 做好日常设备点检，换型setup，换型kit和日常设备维护保养工作',
                                '2. 配合设备工程师持续推进设备的安全，品质，效率改善工作',
                                '3. 以班组为单位做好工作班的设备稳定性，设备品质，设备重点产出的总结',
                                '4. 具备一定的规划总结能力，做好日常涉及影响运营的问题汇总和反馈'
                            ]
                        },
                        requirements: {
                            title: '职位要求',
                            content: [
                                '1. 电气，机电，机械，自动化相关专业毕业的大专，高职学历的毕业生，实习生或相关工作者优先',
                                '2. 服从工作和上一级组织安排，具有较强的执行力',
                                '3. 能适应上四休二(两白两夜)工作制度'
                            ]
                        },
                        category: '技工',
                        keywords: '数控、机电、电气、机械、半导体、测试',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: '设备实习生（倒班岗位）',
                        location: '无锡-宜兴市',
                        experience: '在校生/应届生',
                        education: '大专',
                        salary: '5k-8k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '1. 做好日常设备点检，换型setup，换型kit和日常设备维护保养工作',
                                '2. 配合设备工程师持续推进设备的安全，品质，效率改善工作',
                                '3. 以班组为单位做好工作班的设备稳定性，设备品质，设备重点产出的总结',
                                '4. 具备一定的规划总结能力，做好日常涉及影响运营的问题汇总和反馈'
                            ]
                        },
                        requirements: {
                            title: '职位要求',
                            content: [
                                '1. 电气，机电，机械，自动化相关专业实习生或相关工作者优先',
                                '2. 服从工作和上一级组织安排，具有较强的执行力',
                                '3. 能适应上四休二(两白两夜)工作制度'
                            ]
                        },
                        category: '技工',
                        keywords: '电子、电气、机电、芯片、半导体技术、测试',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    },
                    {
                        title: '设备工程师（实习生）',
                        location: '无锡-宜兴市',
                        experience: '在校生/应届生',
                        education: '本科',
                        salary: '2k-4k',
                        job_info: {
                            title: '职位信息',
                            content: [
                                '参与对国内外市场主流CP设备进行技术评估，高低温能力持续评价',
                                'FT/CP设备的安装调试，设备qualify,PM,Setup,SOP的项目定义和文件编写',
                                'FT/CP良率提升，数据收集分析改善；负责用DOE,QC七大手法分析异常',
                                'FT/CP配套辅助设备设施和装配的规划，技术评估和选型',
                                '持续对现有设备进行技术改造，提升适配度、降低成本',
                                '学习与探索，开展设备价值创造、技术专利研发等相关工作',
                                '建立完善的技术人员成长梯队，开展技术类与管理类双向培养',
                                '依据设备基础运行数据，开展稳定性改善、备品备件库存优化等工作',
                                '保障相关部门对产出、质量等相关日常工作的开展'
                            ]
                        },
                        requirements: {
                            title: '职位要求',
                            content: [
                                '1. 机械、电气、自动化、机电一体化等相关专业本科在读或应届毕业生',
                                '2. 具备良好的学习能力和动手能力，对设备技术有浓厚兴趣',
                                '3. 具备良好的沟通能力和团队合作精神'
                            ]
                        },
                        category: '机械设备工程师',
                        keywords: '汽车制造、自动化、设备调试、设备生产、设备安装、设备操作、设备保养/维修半导体',
                        address: '经济开发区杏里路10号光电产业园5幢102室'
                    }
                ]
            },
            
            application_process: {
                title: '应聘流程',
                steps: [
                    { title: '简历投递', desc: '发送简历至邮箱或在线申请' },
                    { title: '简历筛选', desc: 'HR初步筛选，符合条件者进入面试' },
                    { title: '面试评估', desc: '技术面试和综合面试' },
                    { title: '录用通知', desc: '发送录用通知，办理入职手续' }
                ]
            }
        },
        
        // 产品介绍
        products: {
            title: '产品介绍',
            subtitle: '我们的典型产品与解决方案'
        },
        
        // 公司动态
        company_news: {
            title: '公司动态',
            subtitle: '企业最新资讯与公告',
            hero_date: '2025年9月1日',
            hero_title: '宜欣科技二期工程项目正式开业',
            hero_description: '这一重大举措标志着宜欣科技在晶圆三温测试、芯片成品三温测试及车规芯片可靠性试验领域的产能将迎来跨越式提升，为国内半导体产业链注入新动能。二期工程的正式投产，不仅大幅提升了我们的生产能力，更进一步完善了我们在集成电路测试领域的服务体系，为客户提供更加全面、专业的一站式解决方案。',
            hero_image_alt: '宜欣科技二期工程开业剪彩仪式',
            hero_caption: '宜欣科技二期工程开业剪彩仪式'
        },
        
        // 质量目标和质量方针
        quality: {
            title: '质量目标和质量方针',
            goals_title: '质量目标',
            goals: [
                '顾客满意度 95%',
                '交付及时率 100%',
                '我司导致的客诉 0',
                '审核通过率 100%'
            ],
            policy_title: '质量方针',
            policy: '持续为顾客提供卓越的性能，可靠的质量和优质的服务'
        },
        
        // 资质认证
        qualifications: {
            title: '资质认证',
            items: [
                {
                    title: '有害物质过程控制管理体系QC080000认证',
                    content: '通过有害物质过程控制管理体系认证，确保产品符合环保要求和国际标准。',
                    date: '认证时间：2023年9月'
                },
                {
                    title: '两化融合管理体系评定证书',
                    content: '通过两化融合管理体系评定，实现信息化与工业化深度融合发展。',
                    date: '认证时间：2023年10月'
                },
                {
                    title: '环境管理体系ISO 14001认证',
                    content: '通过环境管理体系认证，建立完善的环境保护和可持续发展管理体系。',
                    date: '认证时间：2023年10月'
                },
                {
                    title: '职业健康安全管理体系ISO 45001认证',
                    content: '通过职业健康安全管理体系认证，保障员工健康安全和工作环境。',
                    date: '认证时间：2023年10月'
                },
                {
                    title: '国际权威机构BSI的IATF 16949认证',
                    content: '通过国际汽车工作组技术规范认证，满足汽车行业质量管理要求。',
                    date: '认证时间：2024年3月'
                },
                {
                    title: '质量管理体系ISO 9001认证',
                    content: '通过质量管理体系认证，确保服务质量的持续改进和客户满意度。',
                    date: '认证时间：2024年3月'
                },
                {
                    title: '国家高新技术企业认证',
                    content: '获得国家高新技术企业认定，在技术创新和研发能力方面得到权威认可。',
                    date: '认证时间：2024年12月'
                }
            ]
        },
        
        // 人才理念
        talent_philosophy: {
            title: '人才理念',
            content: '人才是宜欣科技最宝贵的财富。我们相信每个人都有无限的潜能，尊重个体差异、激发员工潜能、让每个人才都能与企业共同成长的高效专业团队。',
            values: [
                { title: '以人为本', desc: '尊重每一个员工，关注职业发展和个人成长' },
                { title: '共同成长', desc: '与公司共同发展，实现个人与企业价值观的统一' },
                { title: '创新驱动', desc: '鼓励创新思维，支持员工在工作中发挥创造力' }
            ],
            benefits: [
                {
                    title: '五险一金',
                    desc: '为员工提供完善的五险一金保障，包括养老、医疗、失业、工伤、生育保险和住房公积金'
                },
                {
                    title: '提供住宿',
                    desc: '为员工提供舒适的住宿环境，解决员工的生活后顾之忧'
                },
                {
                    title: '免费工作餐',
                    desc: '提供营养均衡的工作餐，确保员工在工作期间能够享受到健康的饮食'
                },
                {
                    title: '年终奖金',
                    desc: '根据公司业绩和个人表现，提供丰厚的年终奖金，激励员工创造更大价值'
                },
                {
                    title: '节日福利',
                    desc: '在重要节日为员工提供节日礼品和福利，营造温馨的企业文化氛围'
                },
                {
                    title: '定期体检',
                    desc: '每年组织员工进行健康体检，关注员工身体健康，提供全面的健康保障'
                },
                {
                    title: '绩效奖金',
                    desc: '设立绩效考核体系，根据员工工作表现提供具有竞争力的绩效奖金'
                },
                {
                    title: '公司团建',
                    desc: '定期组织多样化团队建设活动，增强团队凝聚力，促进员工交流，提升团队协作能力与员工归属感'
                }
            ]
        },

        // 新闻动态
        news: {
            title: '新闻动态',
            subtitle: '了解公司最新动态和行业资讯',
            read_more: '阅读更多',
            view_more: '查看更多新闻',
            articles: [
                {
                    category: '公司动态',
                    title: '宜欣科技正式成立，专注集成电路封测服务',
                    excerpt: '2022年5月17日，无锡市宜欣科技有限公司正式成立，致力于为客户提供专业的集成电路测试服务...',
                    date: '2022-05-17'
                },
                {
                    category: '技术发展',
                    title: '引进先进测试设备，提升服务能力',
                    excerpt: '公司持续投入研发，引进国际先进的测试设备，不断提升技术服务能力和测试精度...',
                    date: '2022-08-15'
                },
                {
                    category: '团建活动',
                    title: '精彩团建活动，增强团队凝聚力',
                    excerpt: '我们定期组织丰富多彩的团建活动，促进团队协作，增强企业文化，展现宜欣科技蓬勃向上的精神风貌。',
                    date: '2023-03-20'
                }
            ]
        },

        // 页脚
        footer: {
            desc: '专业的集成电路测试服务提供商，致力于为客户提供高质量的一站式解决方案。',
            services_title: '解决方案',
            products_title: '产品介绍',
            news_title: '新闻中心',
            about_title: '关于宜欣',
            contact_title: '联系信息',
            careers_title: '加入宜欣',
            careers_link_text: '加入我们',
            company_name: '公司名称：',
            company_address: '公司地址：',
            company_phone: '联系电话：',
            company_email: '邮箱：',
            company_name_value: '无锡市宜欣科技有限公司',
            company_address_value: '宜兴市经济技术开发区光电子产业园5幢',
            icp_info: '苏ICP备xxxxxxxx号',
            copyright: '版权所有',
            service_links: {
                core_services: '核心服务',
                wafer_test: 'CP测试',
                final_test: 'FT测试',
                reliability_test: '可靠性实验'
            },
            about_links: {
                company_profile: '公司简介',
                corporate_culture: '企业文化',
                qualifications: '资质认证',
                development_history: '发展历程',
                careers: '加入宜欣'
            },
            links: {
                privacy: '隐私政策',
                terms: '使用条款',
                sitemap: '网站地图'
            }
        }
    },
    
    en: {
        // 页面标题和meta
        title: 'Yixin Technology - Professional IC Packaging and Testing Services',
        description: 'Wuxi Yixin Technology Co., Ltd. provides professional integrated circuit chip packaging and testing services, independent third-party testing solutions',
        
        // 导航菜单
        nav: {
            home: 'Home',
            services: 'Testing Services',
            products: 'Products',
            news: 'News',
            about: 'About Yixin',
            careers: 'Join Yixin',
            contact: 'Contact Us',
            search_placeholder: 'Search...'
        },
        
        // 服务子菜单
        services_menu: {
            wafer_test: 'Wafer Test',
            final_test: 'Final Test',
            reliability_test: 'Reliability Test',
            core_services: 'Core Services'
        },
        
        // 新闻子菜单
        news_menu: {
            company_news: 'Company News',
            exhibition: 'Team Building'
        },
        
        // 关于宜欣子菜单
        about_menu: {
            company_profile: 'Company Profile',
            corporate_culture: 'Corporate Culture',
            qualifications: 'Qualifications',
            development_history: 'Development History'
        },
        
        // 英雄区域
        hero: {
            slide1: {
                title: 'Professional IC Testing Services',
                subtitle: 'Leading technology, reliable quality, serving the global semiconductor industry',
                btn1: 'Learn More',
                btn2: 'Contact Us'
            },
            slide2: {
                title: 'Innovation & Quality Assurance',
                subtitle: 'Advanced testing equipment and strict quality control ensure the reliability of every chip',
                btn1: 'About Us',
                btn2: 'Products'
            },
            slide3: {
                title: 'Global Cooperation, Creating the Future Together',
                subtitle: 'Deep cooperation with internationally renowned companies to build a world-class packaging and testing service platform',
                btn1: 'Partners',
                btn2: 'Latest News'
            },
            slide4: {
                title: 'Green & Sustainable Development',
                subtitle: 'Adopting eco-friendly processes and clean energy, committed to building a green intelligent manufacturing system',
                btn1: 'Sustainability',
                btn2: 'Green Technology'
            }
        },
        
        // 服务概览
        services_overview: {
            title: 'Core Services',
            subtitle: 'Professional integrated circuit packaging and testing services covering the entire industry chain',
            wafer_test: {
                title: 'Wafer Test',
                desc: 'Professional wafer-level testing services to ensure chip quality and performance before packaging',
                link: 'Learn More →'
            },
            final_test: {
                title: 'Final Test',
                desc: 'Comprehensive final chip testing to guarantee product quality and reliability',
                link: 'Learn More →'
            },
            reliability_test: {
                title: 'Reliability Test',
                desc: 'Rigorous reliability testing to ensure long-term stable operation of products',
                link: 'Learn More →'
            }
        },

        // 联系我们
        contact: {
            title: 'Contact Us',
            subtitle: 'Welcome to inquire about our IC packaging and testing services',
            company_info: {
                title: 'Company Headquarters',
                name: 'Wuxi Yixin Technology Co., Ltd.',
                address: 'Building 5, Optoelectronics Industrial Park, Economic Development Zone, Yixing, Wuxi, Jiangsu Province',
                phone: '0510-80710076',
                email: 'liutang@wxyxkj.com.cn'
            },
            second_center: {
                title: 'Jiangsu Testing Center',
                name: 'Yixin Technology (Jiashan) Co., Ltd.',
                address: 'Building 6-101, Cuizhan Microelectronics, No. 88 Jinji Road, Huimin Street, Jiashan County, Jiaxing, Zhejiang Province',
                phone: '0510-80710076',
                email: 'liutang@wxyxkj.com.cn'
            },
            service_centers: {
                title: 'Service Centers',
                wuxi: {
                    title: 'Wuxi Yixing Testing Center',
                    address: 'Building 5-102, Optoelectronics Industrial Park, Economic Development Zone, Yixing, Wuxi, Jiangsu',
                    services: 'Main Services: Wafer Test, Final Test, Reliability Test'
                },
                jiaxing: {
                    title: 'Jiaxing Jiashan Packaging Center',
                    address: 'Building 6-101, Cuizhanwei, No.88 Jinji Road, Huimin Street, Jiashan County, Jiaxing, Zhejiang',
                    services: 'Main Services: Chip Packaging, Professional Testing Services'
                }
            },
            form: {
                title: 'Online Consultation',
                name: 'Name',
                company: 'Company',
                phone: 'Phone',
                email: 'Email',
                service: 'Service Type',
                service_options: {
                    placeholder: 'Please select service type',
                    wafer_test: 'Wafer Test',
                    final_test: 'Final Test',
                    reliability: 'Reliability Test',
                    other: 'Other Services'
                },
                message: 'Requirements',
                message_placeholder: 'Please describe your requirements in detail...',
                submit: 'Submit'
            }
        },
        
        // 详细服务页面
        detailed_services: {
            title: 'Testing Services',
            subtitle: 'Professional integrated circuit packaging and testing services, comprehensive quality assurance',
            
            wafer_test: {
                title: 'Wafer Test',
                subtitle: 'Professional wafer-level testing services to ensure chip quality and performance before packaging',
                overview: {
                    title: 'Service Overview',
                    content: 'Wafer testing is a critical step in the integrated circuit manufacturing process. Through electrical performance testing of chips on wafers, qualified chips are screened to improve packaging efficiency and product quality.'
                },
                specs: {
                    title: 'Technical Specifications',
                    items: [
                        'Support 4-inch to 12-inch wafer testing',
                        'Test accuracy: ±0.1%',
                        'Test temperature range: -40°C to +150°C',
                        'Support multiple package types'
                    ]
                },
                process: {
                    title: 'Test Process',
                    items: [
                        'Wafer receiving and inspection',
                        'Test program loading',
                        'Electrical performance test execution',
                        'Data analysis and reporting',
                        'Qualified chip marking'
                    ]
                },
                applications: {
                    title: 'Application Areas',
                    content: 'Suitable for wafer-level testing of various integrated circuits including analog chips, digital chips, mixed-signal chips, and power chips.'
                },
                hero_pages: [
                    { title: 'TEL Probe Station', description: 'Room/Hot/Cold -55~200℃', features: ['8–12 inch', 'CP'], image_alt: 'TEL Probe Station' },
                    { title: 'TSK Probe Station', description: 'Room/Hot/Cold -55~200℃', features: ['8–12 inch', 'CP'], image_alt: 'TSK Probe Station' },
                    { title: 'Chang Chuan Probe Station', description: 'Room/Hot/Cold (Room~150℃)', features: ['8–12 inch', 'CP'], image_alt: 'Chang Chuan Probe Station' },
                    { title: 'SIDEA Probe Station', description: 'Room/Hot/Cold -55~200℃', features: ['8–12 inch', 'CP'], image_alt: 'SIDEA Probe Station' }
                ]
            },
            
            final_test: {
                title: 'Final Test',
                subtitle: 'Comprehensive final chip testing to guarantee product quality and reliability',
                test_range: {
                    title: 'Test Range',
                    items: [
                        'Functional Test: Verify chip functionality integrity',
                        'Parameter Test: Check electrical parameters compliance',
                        'Timing Test: Verify signal timing characteristics',
                        'Power Test: Measure static and dynamic power consumption'
                    ]
                },
                equipment: {
                    title: 'Test Equipment',
                    content: 'Equipped with internationally advanced Automatic Test Equipment (ATE), supporting high-speed, high-precision testing to ensure accuracy and consistency of test results.'
                },
                process: {
                    title: 'Service Process',
                    items: [
                        'Product receiving and classification',
                        'Test program development/verification',
                        'Batch test execution',
                        'Data statistical analysis',
                        'Product grading and packaging'
                    ]
                },
                quality: {
                    title: 'Quality Standards',
                    content: 'Strictly execute testing according to international standards, provide detailed test reports and data analysis to ensure product quality meets customer requirements.'
                },
                hero_pages: [
                    { title: 'Linear Tri-Temperature Sorter', description: 'Room/Hot/Cold -55~175℃ Tj', features: ['DFN2x2~40x40, QFP, LGA, BGA, SOP, MSOP, TSSOP series', 'FT-PNP, Tray in/out, Bowl in, Tray & Bowl out, Tube in/out'], image_alt: 'Linear Tri-Temperature Sorter' },
                    { title: 'Turret Test & Program Integrated Machine', description: 'Room', features: ['QFN1x1~QFN8x8, DFN, SOP, SOT', 'FT-Turret, Bowl in, Tray & Bowl out'], image_alt: 'Turret Test & Program Integrated Machine' },
                    { title: 'Gravity Test & Program Integrated Machine', description: 'Room', features: ['TSSOP series', 'FT-Gravity, Bowl in, Tray & Bowl out'], image_alt: 'Gravity Test & Program Integrated Machine' },
                    { title: 'Linear Tray Optical Inspection & Taping Machine', description: 'Room', features: ['QFN3x3~40x40 QFP series, LGA, BGA series, SOP series', 'LS, Tray in/out'], image_alt: 'Linear Tray Optical Inspection & Taping Machine' }
                ]
            },
            
            reliability_test: {
                title: 'Reliability Test',
                subtitle: 'Rigorous reliability testing to ensure long-term stable operation of products',
                principle: {
                    title: 'Test Principle',
                    content: 'By simulating various stress conditions that products may encounter in actual use environments, evaluate product reliability and service life.'
                },
                conditions: {
                    title: 'Test Conditions',
                    items: [
                        'High temperature aging: 85°C to 150°C',
                        'Temperature cycling: -40°C to +125°C',
                        'Humidity test: 85%RH/85°C',
                        'Voltage stress test'
                    ]
                },
                cycle: {
                    title: 'Test Cycle',
                    content: 'According to product type and customer requirements, test cycles range from hours to thousands of hours, providing flexible test solutions.'
                },
                analysis: {
                    title: 'Reliability Analysis',
                    content: 'Provide failure rate analysis, life prediction, reliability assessment reports to help customers optimize product design and manufacturing processes.'
                },
                hero_pages: [
                    { title: 'Lead-free Hot Air Reflow Soldering Machine', description: 'Pre-treatment for reliability tests of hermetic SMT components', features: ['Room~300℃'], image_alt: 'HTOL High Temperature Operating Life' },
                    { title: 'C-SAM', description: 'Pre-treatment for reliability tests of hermetic SMT components', features: [], image_alt: 'Temperature Cycling (TC)' },
                    { title: 'High Temperature Storage Chamber', description: 'Unbiased Highly Accelerated Stress Test (HAST) for moisture resistance', features: ['110.0~140.0℃ (at 85%RH)'], image_alt: 'High Temperature Storage (HTS)' },
                    { title: 'Temperature & Humidity Chamber', description: 'Pre-treatment for reliability tests of hermetic SMT components', features: ['-70~150℃ / 25~98%RH'], image_alt: 'HAST High Accelerated Humidity Stress Life' },
                    { title: 'Thermal Shock Chamber', description: 'Temperature cycling test', features: ['High chamber: 60℃~220℃; Low chamber: -80℃~70℃'], image_alt: 'THB Temperature-Humidity-Bias' },
                    { title: 'High Temperature Oven', description: 'High temperature storage life', features: ['Ambient 20℃~200℃'], image_alt: 'LTS Low Temperature Storage' }
                ]
            }
        },
        
        // 关于宜欣模块
        about: {
            title: 'About Yixin',
            subtitle: 'Professional integrated circuit packaging and testing service provider',
            nav_buttons: {
                company_profile: 'Company Profile',
                corporate_culture: 'Corporate Culture',
                qualifications: 'Qualifications',
                development_history: 'Development History'
            },
            
            company_profile: {
                title: 'Company Profile',
                intro: 'Wuxi Yixin Technology Co., Ltd. was established on May 17, 2022, as a professional semiconductor high-tech enterprise engaged in integrated circuit chip packaging and testing. The company is committed to providing customers with independent third-party IC packaging and testing services, including technical services, technical development, technical consulting, technical exchange, technology transfer and technology promotion.',
                description: 'Headquartered in Yixing, Wuxi (Jiangsu Province) at the Optoelectronics Industrial Park within the Economic & Technological Development Zone, with a testing center in Yixing. We operate a complete service network layout and own advanced packaging and testing equipment with a professional technical team, delivering efficient and reliable IC packaging and testing solutions.',
                stats: {
                    founded: { label: 'Founded', value: '2022' },
                    centers: { label: 'Service Centers', value: '2+' },
                    clients: { label: 'Clients Served', value: '50+' },
                    precision: { label: 'Test Precision', value: '±0.1%' }
                },
                services: {
                    title: 'Main Services',
                    wafer_test: { title: 'Wafer Test', desc: 'Professional wafer-level testing services' },
                    final_test: { title: 'Final Test', desc: 'Comprehensive chip functional testing' },
                    reliability_test: { title: 'Reliability Test', desc: 'Rigorous reliability verification' },
                    other: { title: 'Other Services', desc: 'Professional testing services' }
                }
            },
            
            corporate_culture: {
                title: 'Corporate Culture',
                mission: {
                    title: 'Mission',
                    content: 'To provide professional and efficient integrated circuit packaging and testing services for customers, promote semiconductor industry development, and become a trusted partner for customers.'
                },
                vision: {
                    title: 'Vision',
                    content: 'To become a leading independent third-party integrated circuit packaging and testing service provider in China, contributing to the development of China\'s semiconductor industry.'
                },
                values: {
                    title: 'Core Values',
                    content: 'Integrity, Professionalism, Innovation, Win-Win. Customer-centered, quality-focused, innovation-driven, win-win oriented.'
                },
                philosophy: {
                    title: 'Business Philosophy',
                    content: 'Quality first, customer supreme, continuous improvement, pursuit of excellence. Create value for customers, create opportunities for employees, create wealth for society.'
                },
                team_spirit: {
                    title: 'Team Spirit',
                    content: 'We advocate teamwork and believe in the power of collective wisdom. Every team member is an indispensable part, and we work together to pursue excellent service quality.'
                },
                innovation: {
                    title: 'Innovation Culture',
                    content: 'Innovation is the driving force of our development. We encourage employees to try new technologies and methods, continuously improving service levels and technical capabilities.'
                },
                customer_focus: {
                    title: 'Customer Orientation',
                    content: 'Customer success is our success. We always focus on customer needs, provide personalized solutions, and grow together with customers.'
                }
            },
            
            qualifications: {
                title: 'Qualifications',
                iso9001: {
                    title: 'ISO 9001 Quality Management System Certification',
                    content: 'Certified by the International Organization for Standardization Quality Management System to ensure continuous improvement of service quality and customer satisfaction.',
                    date: 'Certification Date: October 2022',
                    validity: 'Valid Until: October 2025'
                },
                cnas: {
                    title: 'CNAS Laboratory Accreditation',
                    content: 'Accredited by China National Accreditation Service for Conformity Assessment, test results have international mutual recognition qualifications.',
                    date: 'Certification Date: March 2023',
                    validity: 'Valid Until: March 2026'
                },
                high_tech: {
                    title: 'High-tech Enterprise Certification',
                    content: 'Certified as a national high-tech enterprise, recognized for technical innovation and R&D capabilities.',
                    date: 'Certification Date: August 2023',
                    validity: 'Valid Until: August 2026'
                },
                ip_management: {
                    title: 'Intellectual Property Management System Certification',
                    content: 'Established a comprehensive intellectual property management system to protect technological innovation achievements and respect intellectual property rights.',
                    date: 'Certification Date: December 2023',
                    validity: 'Valid Until: December 2026'
                },
                quality_commitment: {
                    title: 'Quality Commitment',
                    content: 'We strictly implement quality management according to international standards, ensuring every service meets the highest standards. Through continuous quality improvement and innovation, we provide reliable and efficient packaging and testing services for customers.'
                }
            },
            
            development_history: {
                title: 'Development History',
                timeline: [
                    {
                        date: 'May 2022',
                        title: 'Company Establishment',
                        content: 'Wuxi Yixin Technology Co., Ltd. was officially established with registered capital of 10 million yuan, focusing on integrated circuit packaging and testing services.',
                        details: ['Established company development strategy', 'Formed core team', 'Developed business plan']
                    },
                    {
                        date: 'August 2022',
                        title: 'Test Center Project Started Construction',
                        content: 'Introduced internationally advanced testing equipment, established professional testing laboratories with wafer testing and final testing capabilities.',
                        details: ['Purchased advanced testing equipment', 'Built standardized laboratories', 'Trained technical team']
                    },
                    {
                        date: 'December 2022',
                        title: 'First Customers',
                        content: 'Successfully served first batch of customers, received high customer recognition, established good market reputation.',
                        details: ['Completed first batch of orders', 'Established customer relationships', 'Optimized service processes']
                    },
                    {
                        date: 'June 2023',
                        title: 'Business Expansion',
                        content: 'Expanded business in Yixing, Wuxi, further enhancing service capabilities.',
                        details: ['Expanded service coverage', 'Strengthened service capabilities']
                    },
                    {
                        date: '2024',
                        title: 'Future Planning',
                        content: 'Plan to further expand service scale, introduce more advanced equipment, improve technical level, become industry-leading enterprise.',
                        details: ['Technical upgrade and transformation', 'Market expansion plan', 'Talent team building']
                    }
                ]
            }
        },
        
        // 加入宜欣模块
        careers: {
            title: 'Join Yixin',
            subtitle: 'Grow with us and create a bright future together',
            
            philosophy: {
                title: 'Talent Philosophy',
                content: 'Talent is the most valuable asset of Yixin Technology. We believe everyone has unlimited potential and are committed to providing employees with broad development platforms and growth opportunities. We advocate an open, inclusive, and innovative corporate culture, encouraging employees to challenge themselves and pursue excellence.',
                values: [
                    { title: 'People-Oriented', desc: 'Respect every employee, focus on career development and personal growth' },
                    { title: 'Grow Together', desc: 'Develop with the company, achieve unity of personal and corporate values' },
                    { title: 'Innovation-Driven', desc: 'Encourage innovative thinking, support employees to be creative at work' }
                ]
            },
            
            career_development: {
                title: 'Career Development System',
                technical: {
                    title: 'Technical Development Track',
                    levels: ['Technician', 'Engineer', 'Senior Engineer', 'Technical Expert', 'Chief Technology Officer']
                },
                management: {
                    title: 'Management Development Track',
                    levels: ['Specialist', 'Supervisor', 'Manager', 'Director', 'Vice President']
                }
            },
            
            recruitment: {
                title: 'Job Openings',
                positions: []
            },
            
            application_process: {
                title: 'Application Process',
                steps: [
                    { title: 'Resume Submission', desc: 'Send resume to email or apply online' },
                    { title: 'Resume Screening', desc: 'HR preliminary screening, qualified candidates enter interview' },
                    { title: 'Interview Assessment', desc: 'Technical interview and comprehensive interview' },
                    { title: 'Job Offer', desc: 'Send job offer, complete onboarding procedures' }
                ]
            }
        },
        
        // Product Introduction
        products: {
            title: 'Product Introduction',
            subtitle: 'Our Typical Products and Solutions'
        },
        
        // Company News
        company_news: {
            title: 'Company News',
            subtitle: 'Latest Corporate Updates and Announcements',
            hero_date: 'September 1, 2025',
            hero_title: 'Yixin Technology Phase II Project Officially Opens',
            hero_description: 'This major initiative marks a leap in Yixin Technology\'s capacity in wafer tri-temperature testing, chip final tri-temperature testing, and automotive chip reliability testing, injecting new momentum into the domestic semiconductor industry chain. The official commissioning of Phase II not only significantly enhances our production capacity but also further improves our service system in the field of integrated circuit testing, providing customers with more comprehensive and professional one-stop solutions.',
            hero_image_alt: 'Yixin Technology Phase II Opening Ribbon-Cutting Ceremony',
            hero_caption: 'Yixin Technology Phase II Opening Ribbon-Cutting Ceremony'
        },
        
        // Quality Objectives and Quality Policy
        quality: {
            title: 'Quality Objectives and Quality Policy',
            goals_title: 'Quality Objectives',
            goals: [
                'Customer Satisfaction 95%',
                'On-time Delivery Rate 100%',
                'Zero Customer Complaints Caused by Us',
                'Audit Pass Rate 100%'
            ],
            policy_title: 'Quality Policy',
            policy: 'Continuously provide customers with excellent performance, reliable quality, and premium services'
        },
        
        // Qualifications and Certifications
        qualifications: {
            title: 'Qualifications and Certifications',
            items: [
                {
                    title: 'Hazardous Substance Process Management System QC080000 Certification',
                    content: 'Passed the hazardous substance process management system certification to ensure products comply with environmental requirements and international standards.',
                    date: 'Certification Date: September 2023'
                },
                {
                    title: 'Integration of Informatization and Industrialization Management System Assessment Certificate',
                    content: 'Passed the integration of informatization and industrialization management system assessment to achieve deep integration of information and industrialization development.',
                    date: 'Certification Date: October 2023'
                },
                {
                    title: 'Environmental Management System ISO 14001 Certification',
                    content: 'Passed the environmental management system certification to establish a comprehensive environmental protection and sustainable development management system.',
                    date: 'Certification Date: October 2023'
                },
                {
                    title: 'Occupational Health and Safety Management System ISO 45001 Certification',
                    content: 'Passed the occupational health and safety management system certification to ensure employee health, safety, and work environment.',
                    date: 'Certification Date: October 2023'
                },
                {
                    title: 'International Authority BSI IATF 16949 Certification',
                    content: 'Passed the International Automotive Task Force technical specification certification to meet automotive industry quality management requirements.',
                    date: 'Certification Date: March 2024'
                },
                {
                    title: 'Quality Management System ISO 9001 Certification',
                    content: 'Passed the quality management system certification to ensure continuous improvement of service quality and customer satisfaction.',
                    date: 'Certification Date: March 2024'
                },
                {
                    title: 'National High-tech Enterprise Certification',
                    content: 'Obtained national high-tech enterprise recognition, acknowledged for technical innovation and R&D capabilities.',
                    date: 'Certification Date: December 2024'
                }
            ]
        },
        
        // Talent Philosophy
        talent_philosophy: {
            title: 'Talent Philosophy',
            content: 'Talent is the most precious asset of Yixin Technology. We believe that everyone has unlimited potential, respect individual differences, stimulate employee potential, and enable every talent to grow together with the company in an efficient and professional team.',
            values: [
                { title: 'People-Oriented', desc: 'Respect every employee, focus on career development and personal growth' },
                { title: 'Common Growth', desc: 'Develop together with the company, achieve unity of personal and corporate values' },
                { title: 'Innovation-Driven', desc: 'Encourage innovative thinking, support employees to exert creativity in work' }
            ],
            benefits: [
                {
                    title: 'Five Social Insurances and One Housing Fund',
                    desc: 'Provide comprehensive five social insurances and one housing fund protection for employees, including pension, medical, unemployment, work injury, maternity insurance, and housing provident fund'
                },
                {
                    title: 'Accommodation Provided',
                    desc: 'Provide comfortable accommodation for employees to solve their living concerns'
                },
                {
                    title: 'Free Work Meals',
                    desc: 'Provide nutritious work meals to ensure employees enjoy healthy diet during work'
                },
                {
                    title: 'Year-end Bonus',
                    desc: 'Provide generous year-end bonuses based on company performance and individual performance to motivate employees to create greater value'
                },
                {
                    title: 'Holiday Benefits',
                    desc: 'Provide holiday gifts and benefits on important holidays to create a warm corporate culture atmosphere'
                },
                {
                    title: 'Regular Physical Examinations',
                    desc: 'Organize annual health check-ups for employees to focus on their physical health and provide comprehensive health protection'
                },
                {
                    title: 'Performance Bonus',
                    desc: 'Set up a performance appraisal system to provide competitive performance bonuses based on employee work performance'
                },
                {
                    title: 'Company Team Building',
                    desc: 'Regularly organize diverse team building activities to enhance team cohesion, promote employee communication, and improve team collaboration and sense of belonging'
                }
            ]
        },

        // 新闻动态
        news: {
            title: 'News & Updates',
            subtitle: 'Stay updated with our latest company news and industry insights',
            read_more: 'Read More',
            view_more: 'View More News',
            articles: [
                {
                    category: 'Company News',
                    title: 'Yixin Technology Officially Established, Focusing on IC Packaging and Testing Services',
                    excerpt: 'On May 17, 2022, Wuxi Yixin Technology Co., Ltd. was officially established, committed to providing professional integrated circuit packaging and testing services...',
                    date: '2022-05-17'
                },
                {
                    category: 'Technology Development',
                    title: 'Introducing Advanced Testing Equipment to Enhance Service Capabilities',
                    excerpt: 'The company continues to invest in R&D, introducing internationally advanced testing equipment, continuously improving technical service capabilities and testing precision...',
                    date: '2022-08-15'
                },
                {
                    category: 'Team Building Activities',
                    title: 'Strengthening Team Cohesion through Engaging Activities',
                    excerpt: 'We organize regular team-building events to foster collaboration and enhance company culture, showcasing the vibrant spirit of Yixin.',
                    date: '2023-03-20'
                }
            ]
        },

        // 页脚
        footer: {
            desc: 'Professional integrated circuit packaging and testing service provider, committed to providing customers with high-quality one-stop solutions.',
            services_title: 'Services',
            products_title: 'Product Introduction',
            news_title: 'News Center',
            about_title: 'About Us',
            contact_title: 'Contact Info',
            careers_title: 'Join Yixin',
            careers_link_text: 'Join Us',
            company_name: 'Company: ',
            company_address: 'Address: ',
            company_phone: 'Phone: ',
            company_email: 'Email: ',
            company_name_value: 'Wuxi Yixin Technology Co., Ltd.',
            company_address_value: 'Building 5, Optoelectronics Industrial Park, Economic and Technological Development Zone, Yixing City',
            icp_info: 'ICP No. xxxxxxxx',
            copyright: 'All Rights Reserved',
            service_links: {
                core_services: 'Core Services',
                wafer_test: 'Wafer Test',
                final_test: 'Final Test',
                reliability_test: 'Reliability Test'
            },
            about_links: {
                company_profile: 'Company Profile',
                corporate_culture: 'Corporate Culture',
                qualifications: 'Qualifications',
                development_history: 'Development History',
                careers: 'Join Us'
            },
            links: {
                privacy: 'Privacy Policy',
                terms: 'Terms of Use',
                sitemap: 'Site Map'
            }
        }
    }
};

// 更新内容为英文
function updateContentToEnglish() {
    const t = translations.en;
    
    // 更新导航菜单
    updateNavigation(t.nav, t.services_menu, t.news_menu, t.about_menu);
    
    // 更新英雄区域
    updateHeroSection(t.hero);
    // 更新英雄区叠加文本（英文）
    const heroOverlayEn = document.querySelector('.hero-overlay-text');
    if (heroOverlayEn) heroOverlayEn.textContent = 'Yixin Manufacturing · One-Chip Intelligent Manufacturing';
    
    // 更新服务概览
    updateServicesOverview(t.services_overview);
    
    // 更新联系我们
    updateContact(t.contact, true);
    
    // 更新页脚
    updateFooter(t.footer);
    
    // 更新详细服务页面
    updateDetailedServices(t.detailed_services);
    
    // 更新关于宜欣页面
    updateAboutSection(t.about);
    
    // 更新加入宜欣页面
    updateCareersSection(t.careers);
    
    // 更新新闻页面
    updateNewsSection(t.news);
    updateProductsSection(t.products);
    updateCompanyNewsSection(t.company_news);
    updateQualityGoalsSection(t.quality_goals_policy);
    
    // 更新页面标题和meta
    // 更新页面标题和meta
    document.title = t.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.description);
    
    // 更新HTML lang属性
    const htmlLang = document.getElementById('htmlLang');
    if (htmlLang) htmlLang.setAttribute('lang', 'en');
}

// 更新内容为中文
function updateContentToChinese() {
    const t = translations.zh;
    
    // 更新导航菜单
    updateNavigation(t.nav, t.services_menu, t.news_menu, t.about_menu);
    
    // 更新英雄区域
    updateHeroSection(t.hero);
    // 更新英雄区叠加文本（中文）
    const heroOverlayZh = document.querySelector('.hero-overlay-text');
    if (heroOverlayZh) heroOverlayZh.textContent = '宜欣制造 一芯智造';
    
    // 更新服务概览
    updateServicesOverview(t.services_overview);
    
    // 更新联系我们
    updateContact(t.contact, false);
    
    // 更新页脚
    updateFooter(t.footer);
    
    // 更新详细服务页面
    updateDetailedServices(t.detailed_services);
    
    // 更新关于宜欣页面
    updateAboutSection(t.about);
    
    // 更新加入宜欣页面
    updateCareersSection(t.careers);
    
    // 更新新闻页面
    updateNewsSection(t.news);
    updateProductsSection(t.products);
    updateCompanyNewsSection(t.company_news);
    updateQualityGoalsSection(t.quality_goals_policy);
    
    // 更新页面标题和meta
    document.title = t.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.description);
    
    // 更新HTML lang属性
    const htmlLang = document.getElementById('htmlLang');
    if (htmlLang) htmlLang.setAttribute('lang', 'zh-CN');
}

// 更新导航菜单
function updateNavigation(nav, services, news, about) {
    // 主导航
    const navLinks = document.querySelectorAll('.nav-link');
    if (navLinks[0]) navLinks[0].textContent = '';
    if (navLinks[1]) navLinks[1].textContent = nav.services;
    if (navLinks[2]) navLinks[2].textContent = nav.products;
    if (navLinks[3]) navLinks[3].textContent = nav.news;
    if (navLinks[4]) navLinks[4].textContent = nav.about;
    if (navLinks[5]) navLinks[5].textContent = nav.careers;
    if (navLinks[6]) navLinks[6].textContent = nav.contact;
    
    // 服务子菜单（与静态结构对齐：依次为 CP、FT、可靠性）
    const serviceDropdown = document.querySelectorAll('.dropdown-menu')[0];
    if (serviceDropdown) {
        const serviceLinks = serviceDropdown.querySelectorAll('a');
        if (serviceLinks[0]) serviceLinks[0].textContent = services.wafer_test;
        if (serviceLinks[1]) serviceLinks[1].textContent = services.final_test;
        if (serviceLinks[2]) serviceLinks[2].textContent = services.reliability_test;
    }
    
    // 新闻子菜单
    const newsDropdown = document.querySelectorAll('.dropdown-menu')[1];
    if (newsDropdown) {
        const newsLinks = newsDropdown.querySelectorAll('a');
        if (newsLinks[0]) newsLinks[0].textContent = news.company_news;
        if (newsLinks[1]) newsLinks[1].textContent = news.exhibition;
    }
    
    // 关于宜欣子菜单
    const aboutDropdown = document.querySelectorAll('.dropdown-menu')[2];
    if (aboutDropdown) {
        const aboutLinks = aboutDropdown.querySelectorAll('a');
        if (aboutLinks[0]) aboutLinks[0].textContent = about.company_profile;
        if (aboutLinks[1]) aboutLinks[1].textContent = about.corporate_culture;
        if (aboutLinks[2]) aboutLinks[2].textContent = about.qualifications;
        if (aboutLinks[3]) aboutLinks[3].textContent = about.development_history;
    }
    
    // 搜索框
    const searchInput = document.querySelector('.search-input');
    if (searchInput) searchInput.placeholder = nav.search_placeholder;
}

// 更新英雄区域
function updateHeroSection(hero) {
    const heroSlides = document.querySelectorAll('.hero-slide');
    
    // 第二张幻灯片（含标题/副标题/按钮）
    // 实际页面结构中，文本内容位于第二张幻灯片，因此在此更新
    if (heroSlides[1]) {
        const slide2Title = heroSlides[1].querySelector('.hero-title');
        const slide2Subtitle = heroSlides[1].querySelector('.hero-subtitle');
        const slide2Buttons = heroSlides[1].querySelectorAll('.btn');

        if (slide2Title) slide2Title.textContent = hero.slide1.title;
        if (slide2Subtitle) slide2Subtitle.textContent = hero.slide1.subtitle;
        if (slide2Buttons[0]) slide2Buttons[0].textContent = hero.slide1.btn1;
        if (slide2Buttons[1]) slide2Buttons[1].textContent = hero.slide1.btn2;
    }
}

// 更新服务概览
function updateServicesOverview(services) {
    const sectionTitle = document.querySelector('#core-services .section-title');
    const sectionSubtitle = document.querySelector('#core-services .section-subtitle');
    
    if (sectionTitle) sectionTitle.textContent = services.title;
    if (sectionSubtitle) sectionSubtitle.textContent = services.subtitle;
    
    const serviceCards = document.querySelectorAll('.service-card');
    
    // 晶圆测试卡片
    if (serviceCards[0]) {
        const title = serviceCards[0].querySelector('.service-title');
        const desc = serviceCards[0].querySelector('.service-desc');
        const link = serviceCards[0].querySelector('.service-link');
        
        if (title) title.textContent = services.wafer_test.title;
        if (desc) desc.textContent = services.wafer_test.desc;
        if (link) link.textContent = services.wafer_test.link;
    }
    
    // 芯片成品测试卡片
    if (serviceCards[1]) {
        const title = serviceCards[1].querySelector('.service-title');
        const desc = serviceCards[1].querySelector('.service-desc');
        const link = serviceCards[1].querySelector('.service-link');
        
        if (title) title.textContent = services.final_test.title;
        if (desc) desc.textContent = services.final_test.desc;
        if (link) link.textContent = services.final_test.link;
    }
    
    // 可靠性实验卡片
    if (serviceCards[2]) {
        const title = serviceCards[2].querySelector('.service-title');
        const desc = serviceCards[2].querySelector('.service-desc');
        const link = serviceCards[2].querySelector('.service-link');
        
        if (title) title.textContent = services.reliability_test.title;
        if (desc) desc.textContent = services.reliability_test.desc;
        if (link) link.textContent = services.reliability_test.link;
    }
}


// 更新联系我们
function updateContact(contact, isEnglish = false) {
    const sectionTitle = document.querySelector('#contact .section-title');
    const sectionSubtitle = document.querySelector('#contact .section-subtitle');
    
    if (sectionTitle) sectionTitle.textContent = contact.title;
    if (sectionSubtitle) sectionSubtitle.textContent = contact.subtitle;
    
    // 公司信息 - 分别更新两个中心模块
    const firstCenterTitle = document.querySelector('.contact-info .contact-item:first-child h3');
    const secondCenterTitle = document.querySelector('#second-center h3');
    
    if (firstCenterTitle) firstCenterTitle.textContent = contact.company_info.title;
    if (secondCenterTitle) secondCenterTitle.textContent = contact.second_center.title;
    
    // 根据语言设置标签文本
    const nameLabel = isEnglish ? 'Company: ' : '公司名称：';
    const addressLabel = isEnglish ? 'Address: ' : '地址：';
    const phoneLabel = isEnglish ? 'Phone: ' : '电话：';
    const emailLabel = isEnglish ? 'Email: ' : '邮箱：';
    
    // 更新第一个中心的公司信息
    const firstCenterNameLabel = document.querySelector('.contact-info .contact-item:first-child .company-name-label');
    const firstCenterNameValue = document.querySelector('.contact-info .contact-item:first-child .company-name-value');
    const firstCenterAddressLabel = document.querySelector('.contact-info .contact-item:first-child .company-address-label');
    const firstCenterAddressValue = document.querySelector('.contact-info .contact-item:first-child .company-address-value');
    const firstCenterPhoneLabel = document.querySelector('.contact-info .contact-item:first-child .company-phone-label');
    const firstCenterPhoneValue = document.querySelector('.contact-info .contact-item:first-child .company-phone-value');
    const firstCenterEmailLabel = document.querySelector('.contact-info .contact-item:first-child .company-email-label');
    const firstCenterEmailValue = document.querySelector('.contact-info .contact-item:first-child .company-email-value');
    
    if (firstCenterNameLabel) firstCenterNameLabel.textContent = nameLabel;
    if (firstCenterNameValue) firstCenterNameValue.textContent = contact.company_info.name;
    if (firstCenterAddressLabel) firstCenterAddressLabel.textContent = addressLabel;
    if (firstCenterAddressValue) firstCenterAddressValue.textContent = contact.company_info.address;
    if (firstCenterPhoneLabel) firstCenterPhoneLabel.textContent = phoneLabel;
    if (firstCenterPhoneValue) firstCenterPhoneValue.textContent = contact.company_info.phone;
    if (firstCenterEmailLabel) firstCenterEmailLabel.textContent = emailLabel;
    if (firstCenterEmailValue) firstCenterEmailValue.textContent = contact.company_info.email;
    
    // 更新第二个中心的公司信息
    const secondCenterNameLabel = document.querySelector('#second-center .company-name-label');
    const secondCenterNameValue = document.querySelector('#second-center .company-name-value');
    const secondCenterAddressLabel = document.querySelector('#second-center .company-address-label');
    const secondCenterAddressValue = document.querySelector('#second-center .company-address-value');
    const secondCenterPhoneLabel = document.querySelector('#second-center .company-phone-label');
    const secondCenterPhoneValue = document.querySelector('#second-center .company-phone-value');
    const secondCenterEmailLabel = document.querySelector('#second-center .company-email-label');
    const secondCenterEmailValue = document.querySelector('#second-center .company-email-value');
    
    if (secondCenterNameLabel) secondCenterNameLabel.textContent = nameLabel;
    if (secondCenterNameValue) secondCenterNameValue.textContent = contact.second_center.name;
    if (secondCenterAddressLabel) secondCenterAddressLabel.textContent = addressLabel;
    if (secondCenterAddressValue) secondCenterAddressValue.textContent = contact.second_center.address;
    if (secondCenterPhoneLabel) secondCenterPhoneLabel.textContent = phoneLabel;
    if (secondCenterPhoneValue) secondCenterPhoneValue.textContent = contact.second_center.phone;
    if (secondCenterEmailLabel) secondCenterEmailLabel.textContent = emailLabel;
    if (secondCenterEmailValue) secondCenterEmailValue.textContent = contact.second_center.email;
    
    

}

// 更新页脚
function updateFooter(footer) {
    const footerDesc = document.querySelector('.footer-desc');
    if (footerDesc) footerDesc.textContent = footer.desc;

    // 更新footer logo旁的公司名称文本（不影响logo图片）
    const footerLogo = document.querySelector('.footer-logo');
    if (footerLogo) {
        const textNode = Array.from(footerLogo.childNodes).find(n => n.nodeType === 3 && n.textContent.trim().length > 0);
        const companyName = footer.company_name_value || 'Wuxi Yixin Technology Co., Ltd.';
        if (textNode) {
            textNode.textContent = companyName;
        } else {
            footerLogo.appendChild(document.createTextNode(companyName));
        }
    }
    
    const footerTitles = document.querySelectorAll('.footer-title');
    if (footerTitles[0]) footerTitles[0].textContent = footer.services_title;
    if (footerTitles[1]) footerTitles[1].textContent = footer.products_title;
    if (footerTitles[2]) footerTitles[2].textContent = footer.news_title;
    if (footerTitles[3]) footerTitles[3].textContent = footer.about_title;
    
    // 更新联系信息标题
    const contactTitle = document.getElementById('footer-contact-title');
    if (contactTitle) contactTitle.textContent = footer.contact_title;
    
    // 更新服务链接（与静态结构对齐：依次为 CP、FT、可靠性）
    const serviceLinks = document.querySelectorAll('.footer-section:nth-child(2) .footer-links a');
    if (footer.service_links) {
        if (serviceLinks[0]) serviceLinks[0].textContent = footer.service_links.wafer_test;
        if (serviceLinks[1]) serviceLinks[1].textContent = footer.service_links.final_test;
        if (serviceLinks[2]) serviceLinks[2].textContent = footer.service_links.reliability_test;
    }
    
    // 更新关于我们链接
    const aboutLinks = document.querySelectorAll('.footer-section:nth-child(5) .footer-links a');
    if (footer.about_links) {
        if (aboutLinks[0]) aboutLinks[0].textContent = footer.about_links.company_profile;
        if (aboutLinks[1]) aboutLinks[1].textContent = footer.about_links.corporate_culture;
        if (aboutLinks[2]) aboutLinks[2].textContent = footer.about_links.qualifications;
        if (aboutLinks[3]) aboutLinks[3].textContent = footer.about_links.development_history;
        if (aboutLinks[4]) aboutLinks[4].textContent = footer.about_links.careers;
    }

    // 更新“加入宜欣/Join Us”列的链接
    const careersLinks = document.querySelectorAll('.footer-section:nth-child(6) .footer-links a');
    if (careersLinks[0]) careersLinks[0].textContent = (footer.careers_link_text || (footer.about_links && footer.about_links.careers));
    
    // 更新联系信息 - 使用新的ID选择器
    const companyNameLabel = document.getElementById('footer-company-name-label');
    const companyNameValue = document.getElementById('footer-company-name-value');
    const companyAddressLabel = document.getElementById('footer-company-address-label');
    const companyAddressValue = document.getElementById('footer-company-address-value');
    const companyPhoneLabel = document.getElementById('footer-company-phone-label');
    const companyPhoneValue = document.getElementById('footer-company-phone-value');
    const companyEmailLabel = document.getElementById('footer-company-email-label');
    const companyEmailValue = document.getElementById('footer-company-email-value');
    
    if (companyNameLabel) companyNameLabel.textContent = footer.company_name;
    if (companyNameValue) companyNameValue.textContent = footer.company_name_value || 'Wuxi Yixin Technology Co., Ltd.';
    if (companyAddressLabel) companyAddressLabel.textContent = footer.company_address;
    if (companyAddressValue) companyAddressValue.textContent = footer.company_address_value || 'Building 5, Optoelectronics Industrial Park, Economic and Technological Development Zone, Yixing City';
    if (companyPhoneLabel) companyPhoneLabel.textContent = footer.company_phone;
    if (companyPhoneValue) companyPhoneValue.textContent = '0510-80710076';
    if (companyEmailLabel) companyEmailLabel.textContent = footer.company_email;
    if (companyEmailValue) companyEmailValue.textContent = 'liutang@wxyxkj.com.cn';
    
    // 版权信息
    const copyright = document.querySelector('.copyright p');
    if (copyright) {
        copyright.innerHTML = `&copy; 2024 ${footer.company_name_value || 'Wuxi Yixin Technology Co., Ltd.'} ${footer.copyright} | ${footer.icp_info || 'ICP No. xxxxxxxx'}`;
    }
    
    // 底部链接
    const footerLinksBottom = document.querySelectorAll('.footer-links-bottom a');
    if (footerLinksBottom[0]) footerLinksBottom[0].textContent = footer.links.privacy;
    if (footerLinksBottom[1]) footerLinksBottom[1].textContent = footer.links.terms;
    if (footerLinksBottom[2]) footerLinksBottom[2].textContent = footer.links.sitemap;
}

// 导航功能初始化
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // 平滑滚动
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // 滚动时高亮当前导航项
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// 英雄区域轮播图
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval;
    
    // 显示指定幻灯片
    function showSlide(index) {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.add('active');
                slide.classList.remove('slide-out');
            } else if (i < index) {
                slide.classList.remove('active');
                slide.classList.add('slide-out');
            } else {
                slide.classList.remove('active');
                slide.classList.remove('slide-out');
            }
        });
        
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });
        
        currentSlide = index;
    }
    
    // 下一张幻灯片
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }
    
    // 自动播放
    function startAutoPlay() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    // 停止自动播放
    function stopAutoPlay() {
        clearInterval(slideInterval);
    }
    
    // 指示器点击事件
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            showSlide(index);
            // 移除自动播放重启逻辑，只保留手动切换
        });
    });
    
    // 移除鼠标悬停自动播放控制
    // const heroSection = document.querySelector('.hero-section');
    // if (heroSection) {
    //     heroSection.addEventListener('mouseenter', stopAutoPlay);
    //     heroSection.addEventListener('mouseleave', startAutoPlay);
    // }
    
    // 关闭自动播放功能
    // if (slides.length > 1) {
    //     startAutoPlay();
    // }
}

// 滚动效果
function initScrollEffects() {
    // 头部滚动效果
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // 添加滚动时的背景效果
        if (scrollTop > 50) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#ffffff';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // 元素进入视口时的动画效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animateElements = document.querySelectorAll('.service-card, .news-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// 移动端菜单
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navExtras = document.querySelector('.nav-extras');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            const isOpen = navMenu.classList.contains('mobile-open');
            
            if (isOpen) {
                navMenu.classList.remove('mobile-open');
                navExtras.classList.remove('mobile-open');
                document.body.style.overflow = '';
            } else {
                navMenu.classList.add('mobile-open');
                navExtras.classList.add('mobile-open');
                document.body.style.overflow = 'hidden';
            }
            
            // 切换汉堡菜单图标
            this.classList.toggle('active');
        });
    }
    
    // 点击菜单项时关闭移动端菜单
    const mobileNavLinks = document.querySelectorAll('.nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('mobile-open');
                navExtras.classList.remove('mobile-open');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

// 搜索功能
function initSearch() {
    const searchIconBtn = document.getElementById('searchIconBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchCloseBtn = document.getElementById('searchCloseBtn');
    const searchPopupInput = document.getElementById('searchPopupInput');
    const searchPopupBtn = document.getElementById('searchPopupBtn');
    
    // 搜索图标点击事件 - 打开弹出搜索栏
    if (searchIconBtn) {
        searchIconBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            openSearchPopup();
        });
    }
    
    // 关闭按钮点击事件
    if (searchCloseBtn) {
        searchCloseBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            closeSearchPopup();
        });
    }
    
    // 搜索按钮点击事件
    if (searchPopupBtn) {
        searchPopupBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const query = searchPopupInput.value.trim();
            if (query) {
                performSearch(query);
                closeSearchPopup();
            }
        });
    }
    
    // 输入框回车事件
    if (searchPopupInput) {
        searchPopupInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    performSearch(query);
                    closeSearchPopup();
                }
            }
        });
        
        // 阻止输入框点击事件冒泡
        searchPopupInput.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // 点击遮罩层关闭搜索弹窗
    if (searchOverlay) {
        searchOverlay.addEventListener('click', function(e) {
            if (e.target === searchOverlay) {
                closeSearchPopup();
            }
        });
    }
    
    // ESC键关闭搜索弹窗
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('active')) {
            closeSearchPopup();
        }
    });
    
    // 打开搜索弹窗
    function openSearchPopup() {
        if (searchOverlay) {
            searchOverlay.classList.add('active');
            // 允许页面滚动，不设置 overflow: hidden
            // 延迟聚焦，确保动画完成
            setTimeout(() => {
                if (searchPopupInput) {
                    searchPopupInput.focus();
                }
            }, 300);
        }
    }
    
    // 关闭搜索弹窗
    function closeSearchPopup() {
        if (searchOverlay) {
            searchOverlay.classList.remove('active');
            // 不需要恢复 overflow 设置，因为打开时没有修改
            if (searchPopupInput) {
                searchPopupInput.value = '';
                searchPopupInput.blur();
            }
        }
    }
}

// 执行搜索
function performSearch(query) {
    // 简单的页面内搜索实现
    const searchableElements = document.querySelectorAll('h1, h2, h3, p, .service-title, .news-title');
    const results = [];
    
    searchableElements.forEach(element => {
        if (element.textContent.toLowerCase().includes(query.toLowerCase())) {
            results.push(element);
        }
    });
    
    if (results.length > 0) {
        // 滚动到第一个匹配结果
        const firstResult = results[0];
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = firstResult.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        // 高亮显示搜索结果
        results.forEach(element => {
            element.style.backgroundColor = '#fff3cd';
            element.style.padding = '5px';
            element.style.borderRadius = '4px';
            
            // 3秒后移除高亮
            setTimeout(() => {
                element.style.backgroundColor = '';
                element.style.padding = '';
                element.style.borderRadius = '';
            }, 3000);
        });
        
        alert(`找到 ${results.length} 个相关结果`);
    } else {
        alert('未找到相关内容');
    }
}

// 工具函数：防抖
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// 添加移动端菜单样式（通过JavaScript动态添加）
function addMobileMenuStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .nav-menu.mobile-open {
                display: flex;
                flex-direction: column;
                position: fixed;
                top: 80px;
                left: 0;
                right: 0;
                background-color: white;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                padding: 20px;
                z-index: 999;
            }
            
            .nav-extras.mobile-open {
                display: flex;
                flex-direction: column;
                position: fixed;
                top: 300px;
                left: 0;
                right: 0;
                background-color: white;
                padding: 20px;
                z-index: 999;
                border-top: 1px solid #eee;
            }
            
            .mobile-menu-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .mobile-menu-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            
            .mobile-menu-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
    `;
    document.head.appendChild(style);
}

// 初始化移动端菜单样式
addMobileMenuStyles();

// 语言切换功能
function initLanguageSwitch() {
    const languageBtn = document.getElementById('languageBtn');
    const languageMenu = document.getElementById('languageMenu');
    const languageOptions = document.querySelectorAll('.language-option');
    const currentLangSpan = document.querySelector('.current-lang');
    
    if (!languageBtn || !languageMenu) {
        console.error('Language switch elements not found');
        return;
    }
    
    // 点击语言选项
    languageOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const selectedLang = this.getAttribute('data-lang');
            const selectedText = this.querySelector('.lang-text').textContent;
            
            // 移除所有活动状态
            languageOptions.forEach(opt => opt.classList.remove('active'));
            
            // 添加当前活动状态
            this.classList.add('active');
            
            // 更新按钮显示的语言
            if (currentLangSpan) currentLangSpan.textContent = selectedText;
            
            // 调用语言切换函数
            console.log(`切换到${selectedText}语言`);
            switchLanguage(selectedLang);
        });
    });
    
    // 初始化默认语言（根据当前激活的选项或回退到中文）
    const activeOption = document.querySelector('.language-option.active');
    let defaultLang = 'zh';
    let defaultText = '中文';
    if (activeOption) {
        defaultLang = activeOption.getAttribute('data-lang') || defaultLang;
        const txt = activeOption.querySelector('.lang-text');
        defaultText = txt ? txt.textContent : defaultText;
    }
    if (currentLangSpan) currentLangSpan.textContent = defaultText;
    switchLanguage(defaultLang);
}

// 关于宜欣标签页导航功能
function initAboutNavigation() {
    // 等待DOM完全加载
    setTimeout(() => {
        const navButtons = document.querySelectorAll('.about-nav-btn');
        const aboutPages = document.querySelectorAll('.about-page');
        
        console.log('Found nav buttons:', navButtons.length);
        console.log('Found about pages:', aboutPages.length);
        
        // 如果没有导航按钮，直接返回，不显示错误信息
        if (navButtons.length === 0) {
            console.log('No navigation buttons found, skipping navigation initialization');
            return;
        }
        
        navButtons.forEach((button, index) => {
            const targetId = button.getAttribute('data-target');
            console.log(`Button ${index}: target=${targetId}`);
            
            // 移除之前的事件监听器
            button.removeEventListener('click', handleButtonClick);
            
            // 添加新的事件监听器
            button.addEventListener('click', function(e) {
                console.log(`Button clicked: ${targetId}`);
                e.preventDefault();
                e.stopPropagation();
                
                // 移除所有活动状态
                navButtons.forEach(btn => {
                    btn.classList.remove('active');
                    console.log('Removed active from button:', btn.getAttribute('data-target'));
                });
                
                aboutPages.forEach(page => {
                    page.classList.remove('active');
                    console.log('Removed active from page:', page.id);
                });
                
                // 添加活动状态
                this.classList.add('active');
                console.log('Added active to button:', targetId);
                
                const targetPage = document.getElementById(targetId);
                console.log('Target page found:', targetPage);
                
                if (targetPage) {
                    targetPage.classList.add('active');
                    console.log(`Successfully activated page: ${targetId}`);
                } else {
                    console.error(`Page not found: ${targetId}`);
                }
            }, true); // 使用捕获阶段
        });

        // 根据URL哈希激活对应的关于页面与按钮
        function activateAboutPageById(pageId) {
            if (!pageId) return;
            const validIds = Array.from(aboutPages).map(p => p.id);
            if (!validIds.includes(pageId)) return;

            // 清除现有激活状态
            navButtons.forEach(btn => btn.classList.remove('active'));
            aboutPages.forEach(page => page.classList.remove('active'));

            // 激活目标页面
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.add('active');
                console.log(`Hash activated about page: ${pageId}`);
            }

            // 激活对应的导航按钮
            const matchBtn = Array.from(navButtons).find(btn => btn.getAttribute('data-target') === pageId);
            if (matchBtn) {
                matchBtn.classList.add('active');
                console.log(`Hash activated nav button for: ${pageId}`);
            }
        }

        // 初始根据当前URL哈希激活
        const initialHash = window.location.hash ? window.location.hash.substring(1) : '';
        if (initialHash) {
            activateAboutPageById(initialHash);
        }

        // 监听哈希变化并激活
        window.addEventListener('hashchange', () => {
            const newHash = window.location.hash ? window.location.hash.substring(1) : '';
            activateAboutPageById(newHash);
        });
    }, 100);
}

function handleButtonClick(e) {
    // 空函数，用于移除旧的事件监听器
}

// 平滑滚动到顶部功能
// 添加微信按钮
function addWeChatButton() {
    const weChatBtn = document.createElement('button');
    weChatBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 4.882-1.932 7.621-.55-.302-2.676-2.476-4.81-5.722-6.04C10.85 2.462 9.77 2.188 8.691 2.188z" fill="currentColor"/>
            <circle cx="6.5" cy="8.5" r="1" fill="currentColor"/>
            <circle cx="11" cy="8.5" r="1" fill="currentColor"/>
            <path d="M16.388 11.297c-3.961 0-7.185 2.479-7.185 5.567 0 1.719 1.147 3.267 2.942 4.316a.459.459 0 0 1 .166.518l-.302 1.15c-.019.07-.037.141-.037.166 0 .128.102.23.23.23a.25.25 0 0 0 .128-.037l1.48-.865a.673.673 0 0 1 .558-.074c.784.166 1.588.25 2.42.25 3.961 0 7.185-2.479 7.185-5.567s-3.224-5.654-7.185-5.654z" fill="currentColor"/>
            <circle cx="14" cy="16.5" r="0.8" fill="white" class="wechat-eye"/>
            <circle cx="18.5" cy="16.5" r="0.8" fill="white" class="wechat-eye"/>
        </svg>
    `;
    weChatBtn.className = 'wechat-btn';
    weChatBtn.style.cssText = `
        position: fixed;
        bottom: 170px;
        right: 30px;
        width: 56px;
        height: 56px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        color: var(--primary-color);
        border: 1px solid rgba(131, 0, 0, 0.1);
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 1000;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // 添加悬停效果
    weChatBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
        this.style.background = 'var(--primary-color)';
        this.style.color = 'white';
        // 微信图标眼睛变为主题色
        const eyes = this.querySelectorAll('.wechat-eye');
        eyes.forEach(el => el.setAttribute('fill', getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#830000'));
        // 显示预览图
        weChatPreview.style.opacity = '1';
        weChatPreview.style.visibility = 'visible';
        weChatPreview.style.transform = 'translateX(0)';
    });
    
    weChatBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        this.style.background = 'rgba(255, 255, 255, 0.95)';
        this.style.color = 'var(--primary-color)';
        // 恢复微信图标眼睛为白色
        const eyes = this.querySelectorAll('.wechat-eye');
        eyes.forEach(el => el.setAttribute('fill', 'white'));
        // 隐藏预览图
        weChatPreview.style.opacity = '0';
        weChatPreview.style.visibility = 'hidden';
        weChatPreview.style.transform = 'translateX(8px)';
    });
    
    // 窗口改变时重算预览位置
    window.addEventListener('resize', function(){
        const styles = window.getComputedStyle(weChatBtn);
        const bottomVal = styles.bottom;
        const rightPx = parseInt(styles.right, 10) || 30;
        const btnWidth = weChatBtn.offsetWidth || 56;
        const gap = 12;
        weChatPreview.style.bottom = bottomVal;
        weChatPreview.style.right = (rightPx + btnWidth + gap) + 'px';
    });
    
    document.body.appendChild(weChatBtn);
    
    // 创建微信二维码预览图片（悬浮时在按钮左侧弹出）
    const weChatPreview = document.createElement('img');
    weChatPreview.src = '公司微信公众号.jpg';
    weChatPreview.alt = '公司微信公众号二维码';
    // 计算与按钮一致的垂直位置和左侧弹出位置
    (function positionPreview(){
        const styles = window.getComputedStyle(weChatBtn);
        const bottomVal = styles.bottom;
        const rightPx = parseInt(styles.right, 10) || 30;
        const btnWidth = weChatBtn.offsetWidth || 56;
        const gap = 12; // 与按钮的间距
        weChatPreview.style.bottom = bottomVal;
        weChatPreview.style.right = (rightPx + btnWidth + gap) + 'px';
    })();
    weChatPreview.style.position = 'fixed';
    weChatPreview.style.width = '180px';
    weChatPreview.style.height = '180px';
    weChatPreview.style.objectFit = 'cover';
    weChatPreview.style.borderRadius = '12px';
    weChatPreview.style.background = 'rgba(255, 255, 255, 0.95)';
    weChatPreview.style.border = '1px solid rgba(131, 0, 0, 0.1)';
    weChatPreview.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
    weChatPreview.style.zIndex = '1001';
    weChatPreview.style.opacity = '0';
    weChatPreview.style.visibility = 'hidden';
    weChatPreview.style.transform = 'translateX(8px)';
    weChatPreview.style.transition = 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)';
    weChatPreview.style.pointerEvents = 'none';
    document.body.appendChild(weChatPreview);
    
    // 按钮始终显示
    weChatBtn.style.opacity = '1';
    weChatBtn.style.visibility = 'visible';
    
    // 点击微信按钮（可以添加具体功能）
    weChatBtn.addEventListener('click', function() {
        // 这里可以添加微信相关功能，比如显示二维码等
        console.log('微信按钮被点击');
    });
}

// 添加客服按钮
function addCustomerServiceButton() {
    const customerServiceBtn = document.createElement('button');
    customerServiceBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l1.79-1.79a1.8 1.8 0 0 1 1.95-.43c1.12.37 2.33.57 3.58.57.55 0 1 .45 1 1V21c0 .55-.45 1-1 1C11.61 22 4 14.39 4 5c0-.55.45-1 1-1H8.5c.55 0 1 .45 1 1 0 1.25.2 2.46.57 3.58.16.47.03 1.01-.33 1.37l-1.62 1.84z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `;
    customerServiceBtn.className = 'customer-service-btn';
    customerServiceBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 56px;
        height: 56px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        color: var(--primary-color);
        border: 1px solid rgba(131, 0, 0, 0.1);
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 1000;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // 添加悬停效果
    customerServiceBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
        this.style.background = 'var(--primary-color)';
        this.style.color = 'white';
    });
    
    customerServiceBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        this.style.background = 'rgba(255, 255, 255, 0.95)';
        this.style.color = 'var(--primary-color)';
    });
    
    document.body.appendChild(customerServiceBtn);
    
    // 按钮始终显示
    customerServiceBtn.style.opacity = '1';
    customerServiceBtn.style.visibility = 'visible';
    
    // 点击客服按钮跳转到联系我们页面
    customerServiceBtn.addEventListener('click', function() {
        // 平滑滚动到联系我们部分
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
        console.log('客服按钮被点击，跳转到联系我们页面');
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 添加返回顶部按钮
function addBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 4L12 20M12 4L6 10M12 4L18 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `;
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 56px;
        height: 56px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        color: var(--primary-color);
        border: 1px solid rgba(131, 0, 0, 0.1);
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 1000;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // 添加悬停效果
    backToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
        this.style.background = 'var(--primary-color)';
        this.style.color = 'white';
    });
    
    backToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        this.style.background = 'rgba(255, 255, 255, 0.95)';
        this.style.color = 'var(--primary-color)';
    });
    
    document.body.appendChild(backToTopBtn);
    
    // 滚动时显示/隐藏按钮
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', scrollToTop);
}

// 初始化返回顶部按钮
document.addEventListener('DOMContentLoaded', addBackToTopButton);

// 初始化微信按钮
document.addEventListener('DOMContentLoaded', addWeChatButton);

// 初始化客服按钮
document.addEventListener('DOMContentLoaded', addCustomerServiceButton);

// 时间轴滚动控制功能
function initTimelineScroll() {
    // 获取时间轴容器
    const timeline = document.querySelector('.timeline');
    if (!timeline) {
        console.log('Timeline not found, skipping initialization');
        return;
    }
    
    // 时间轴项目集合与当前索引
    const timelineItems = Array.from(timeline.querySelectorAll('.timeline-item'));
    if (timelineItems.length === 0) {
        console.log('Timeline items not found, skipping initialization');
        return;
    }
    
    let currentIndex = 0;
    let suppressAutoActiveUpdate = false;

    // 滚动距离（每次滚动一个时间轴项目的宽度）
    const scrollDistance = 310; // 280px宽度 + 30px间距
    
    // 滚动到指定位置
    function scrollToPosition(position) {
        timeline.scrollTo({
            left: position,
            behavior: 'smooth'
        });
    }
    
    // 向左滚动
    function scrollLeft() {
        const currentScroll = timeline.scrollLeft;
        const newPosition = Math.max(0, currentScroll - scrollDistance);
        scrollToPosition(newPosition);
    }
    
    // 向右滚动
    function scrollRight() {
        const currentScroll = timeline.scrollLeft;
        const maxScroll = timeline.scrollWidth - timeline.clientWidth;
        const newPosition = Math.min(maxScroll, currentScroll + scrollDistance);
        scrollToPosition(newPosition);
    }
    
    // 设置当前激活索引并同步滚动/焦点
    function setActiveIndex(index, options) {
        const opts = Object.assign({ scroll: true, focus: false }, options || {});
        const clamped = Math.max(0, Math.min(timelineItems.length - 1, index));
        console.log(`setActiveIndex: requested=${index}, clamped=${clamped}, total=${timelineItems.length}`);
        currentIndex = clamped;
        // 更新激活样式
        timelineItems.forEach(item => item.classList.remove('active'));
        const activeItem = timelineItems[clamped];
        if (activeItem) {
            console.log(`Activating timeline item ${clamped}:`, activeItem.querySelector('.timeline-content h4')?.textContent);
            activeItem.classList.add('active');
            if (opts.focus) activeItem.focus();
            if (opts.scroll) {
                suppressAutoActiveUpdate = true;
                scrollToItem(activeItem);
                // 在滚动完成后恢复自动更新（估计时间）
                setTimeout(() => { suppressAutoActiveUpdate = false; }, 600);
                // 滚动后再次确认当前索引的激活状态，防止被误改
                setTimeout(() => {
                    // 强制确认激活状态，不受suppressAutoActiveUpdate影响
                    timelineItems.forEach(item => item.classList.remove('active'));
                    const againItem = timelineItems[currentIndex];
                    if (againItem) {
                        againItem.classList.add('active');
                        console.log(`Re-confirmed active item ${currentIndex}:`, againItem.querySelector('.timeline-content h4')?.textContent);
                    }
                }, 650);
            }
        } else {
            console.log(`No timeline item found at index ${clamped}`);
        }
    }

    // 更新活跃的时间轴项目
    function updateActiveTimelineItem() {
        if (suppressAutoActiveUpdate) return;
        const items = timelineItems;
        const timelineRect = timeline.getBoundingClientRect();
        const timelineCenter = timelineRect.left + timelineRect.width / 2;
        const currentScroll = timeline.scrollLeft;
        const maxScroll = timeline.scrollWidth - timeline.clientWidth;
        
        let closestItem = null;
        let closestDistance = Infinity;
        
        // 检查是否在边界位置
        const isAtStart = currentScroll <= 10; // 允许10px的误差
        const isAtEnd = currentScroll >= maxScroll - 10; // 允许10px的误差
        
        if (isAtStart && items.length > 0) {
            // 在最左边时，激活第一个项目
            closestItem = items[0];
        } else if (isAtEnd && items.length > 0) {
            // 在最右边时，激活最后一个项目
            closestItem = items[items.length - 1];
        } else {
            // 在中间位置时，找到最接近中心的项目
            items.forEach((item, index) => {
                const itemRect = item.getBoundingClientRect();
                const itemCenter = itemRect.left + itemRect.width / 2;
                const distance = Math.abs(itemCenter - timelineCenter);
                
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestItem = item;
                }
            });
        }
        
        // 通过索引统一设置激活项（不重复滚动）
        if (closestItem) {
            const idx = items.indexOf(closestItem);
            if (idx !== -1 && idx !== currentIndex) {
                setActiveIndex(idx, { scroll: false });
            }
        }
    }
    
    // 添加时间轴项目的焦点和交互功能
    function addTimelineItemInteraction() {
        timelineItems.forEach((item, index) => {
            // 添加tabindex使其可获得焦点
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', `时间轴项目 ${index + 1}`);
            
            // 确保元素可以接收点击事件
            item.style.pointerEvents = 'auto';
            item.style.position = 'relative';
            item.style.zIndex = '10';
            
            // 点击事件 - 滚动到该项目并激活
            item.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                setActiveIndex(index, { scroll: true, focus: true });
            });
            
            // 键盘事件支持
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(index, { scroll: true, focus: true });
                }
                // 方向键导航
                else if (e.key === 'ArrowLeft' && index > 0) {
                    e.preventDefault();
                    setActiveIndex(index - 1, { scroll: true, focus: true });
                }
                else if (e.key === 'ArrowRight' && index < timelineItems.length - 1) {
                    e.preventDefault();
                    setActiveIndex(index + 1, { scroll: true, focus: true });
                }
            });
            
            // 焦点事件
            item.addEventListener('focus', () => {
                // 确保焦点项目可见
                setActiveIndex(index, { scroll: true, focus: false });
            });
        });
    }
    
    // 滚动到指定的时间轴项目
    function scrollToItem(item) {
        const itemRect = item.getBoundingClientRect();
        const timelineRect = timeline.getBoundingClientRect();
        const itemLeft = item.offsetLeft;
        const timelineCenter = timeline.clientWidth / 2;
        const itemCenter = item.offsetWidth / 2;
        
        // 计算滚动位置，使项目居中显示
        const scrollPosition = itemLeft - timelineCenter + itemCenter;
        const maxScroll = timeline.scrollWidth - timeline.clientWidth;
        const finalPosition = Math.max(0, Math.min(maxScroll, scrollPosition));
        
        scrollToPosition(finalPosition);
    }
    
    // 监听滚动事件更新活跃项目
    timeline.addEventListener('scroll', updateActiveTimelineItem);
    
    // 初始化时间轴项目交互功能
    addTimelineItemInteraction();
    
    // 初始化并确保第一个项目激活
    setActiveIndex(0, { scroll: false, focus: false });
    
    // 自动滚动到最新项目（最后一个）- 仅在发展历程页面激活时执行
    function scrollToLatest() {
        // 检查当前是否在发展历程页面
        const developmentHistoryPage = document.getElementById('development-history');
        if (developmentHistoryPage && developmentHistoryPage.classList.contains('active')) {
            const lastItem = timeline.querySelector('.timeline-item:last-child');
            if (lastItem) {
                lastItem.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'nearest', 
                    inline: 'center' 
                });
            }
        }
    }
    
    // 监听发展历程页面激活事件
    function onDevelopmentHistoryActivated() {
        // 延迟执行，确保页面完全激活
        setTimeout(() => {
            scrollToLatest();
        }, 500);
    }

    // 监听页面激活
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const target = mutation.target;
                if (target.id === 'development-history' && target.classList.contains('active')) {
                    onDevelopmentHistoryActivated();
                }
            }
        });
    });

    // 开始观察发展历程页面的class变化
    const developmentPage = document.getElementById('development-history');
    if (developmentPage) {
        observer.observe(developmentPage, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
    
    // 移除页面加载时的自动滚动，改为仅在页面激活时滚动
    // setTimeout(scrollToLatest, 1000);
    
    // 添加鼠标滚轮横向滚动支持
    timeline.addEventListener('wheel', function(e) {
        if (e.deltaY !== 0) {
            e.preventDefault();
            this.scrollLeft += e.deltaY;
        }
    });
    
    // 添加触摸滑动支持
    let isDown = false;
    let startX;
    let scrollLeftPos;
    
    timeline.addEventListener('mousedown', function(e) {
        isDown = true;
        timeline.classList.add('active');
        startX = e.pageX - timeline.offsetLeft;
        scrollLeftPos = timeline.scrollLeft;
    });
    
    timeline.addEventListener('mouseleave', function() {
        isDown = false;
        timeline.classList.remove('active');
    });
    
    timeline.addEventListener('mouseup', function() {
        isDown = false;
        timeline.classList.remove('active');
    });
    
    timeline.addEventListener('mousemove', function(e) {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - timeline.offsetLeft;
        const walk = (x - startX) * 2;
        timeline.scrollLeft = scrollLeftPos - walk;
    });
}

// 初始化时间轴滚动功能
document.addEventListener('DOMContentLoaded', initTimelineScroll);

// FT测试页面英雄页面点击切换功能
function initHeroPagesDragSlide() {
    const finalTestSection = document.querySelector('#final-test');
    if (!finalTestSection) return;
    
    const container = finalTestSection.querySelector('.hero-pages-container');
    const wrapper = finalTestSection.querySelector('.hero-pages-wrapper');
    const pages = finalTestSection.querySelectorAll('.hero-page');
    const dots = finalTestSection.querySelectorAll('.hero-dot');
    
    if (!container || !wrapper || pages.length === 0) {
        return;
    }
    
    let currentIndex = 0;
    
    // 更新页面位置和圆点状态
    function updatePagePosition(index, animate = true, isDotClick = false) {
        const translateX = -index * 25; // 每个页面占25%
        
        // 针对圆点点击优化动画速度和曲线
        if (animate) {
            if (isDotClick) {
                // 圆点点击使用更快更流畅的动画
                wrapper.style.transition = 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            } else {
                // 区域点击使用标准动画
                wrapper.style.transition = 'transform 0.3s ease';
            }
        } else {
            wrapper.style.transition = 'none';
        }
        
        wrapper.style.transform = `translateX(${translateX}%)`;
        
        // 更新活跃状态
        pages.forEach((page, i) => {
            page.classList.toggle('active', i === index);
        });
        
        // 更新圆点状态
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    // 英雄页面点击事件（左半区向左切换，右半区向右切换）
    function handlePageClick(e) {
        // 获取点击位置的x坐标相对于容器的位置
        const rect = container.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const containerWidth = rect.width;
        const clickPosition = clickX / containerWidth; // 0到1之间的值
        
        // 如果点击在左半区（0到0.5），向左切换（上一页）
        if (clickPosition < 0.5) {
            currentIndex = currentIndex > 0 ? currentIndex - 1 : pages.length - 1;
        } 
        // 如果点击在右半区（0.5到1），向右切换（下一页）
        else {
            currentIndex = currentIndex < pages.length - 1 ? currentIndex + 1 : 0;
        }
        
        updatePagePosition(currentIndex, true, false);
    }
    
    // 圆点点击事件（修改版本：允许自由切换到任何页面）
    function handleDotClick(e) {
        const clickedDot = e.target;
        const targetIndex = parseInt(clickedDot.dataset.page);
        
        // 允许自由切换到任何页面
        if (!isNaN(targetIndex)) {
            // 防止快速连续点击造成动画冲突
            if (wrapper.style.transition !== 'none') {
                // 立即停止当前动画
                const currentTransform = getComputedStyle(wrapper).transform;
                wrapper.style.transition = 'none';
                wrapper.style.transform = currentTransform;
                
                // 强制重绘
                wrapper.offsetHeight;
            }
            
            currentIndex = targetIndex;
            updatePagePosition(currentIndex, true, true); // 传入isDotClick=true
        }
    }
    
    // 绑定事件
    container.addEventListener('click', handlePageClick);
    
    // 圆点点击事件
    dots.forEach(dot => {
        dot.addEventListener('click', handleDotClick);
    });
    
    // 设置初始样式
    container.style.userSelect = 'none';
    container.style.cursor = 'pointer';
    
    // 初始化第一页
    updatePagePosition(0, false);
    
    // 键盘支持（修改版本：仅允许切换到相邻页面）
    document.addEventListener('keydown', function(e) {
        if (!container.matches(':hover')) return;
        
        if (e.key === 'ArrowLeft') {
            // 向左箭头（向后切换一页）
            currentIndex = currentIndex < pages.length - 1 ? currentIndex + 1 : 0;
            updatePagePosition(currentIndex);
        } else if (e.key === 'ArrowRight') {
            // 向右箭头（向前切换一页）
            currentIndex = currentIndex > 0 ? currentIndex - 1 : pages.length - 1;
            updatePagePosition(currentIndex);
        }
    });
}

// 在页面加载完成后初始化英雄页面点击切换功能
document.addEventListener('DOMContentLoaded', initHeroPagesDragSlide);

// CP测试页面英雄页面点击切换功能
function initWaferTestHeroPagesDragSlide() {
    const waferTestSection = document.querySelector('#wafer-test');
    if (!waferTestSection) return;
    
    const container = waferTestSection.querySelector('.hero-pages-container');
    const wrapper = waferTestSection.querySelector('.hero-pages-wrapper');
    const pages = waferTestSection.querySelectorAll('.hero-page');
    const dots = waferTestSection.querySelectorAll('.hero-dot');
    
    if (!container || !wrapper || pages.length === 0) {
        return;
    }
    
    let currentIndex = 0;
    
    // 更新页面位置和圆点状态
    function updatePagePosition(index, animate = true, isDotClick = false) {
        const translateX = -index * 25; // 每个页面占25%
        
        // 针对圆点点击优化动画速度和曲线
        if (animate) {
            if (isDotClick) {
                // 圆点点击使用更快更流畅的动画
                wrapper.style.transition = 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            } else {
                // 区域点击使用标准动画
                wrapper.style.transition = 'transform 0.3s ease';
            }
        } else {
            wrapper.style.transition = 'none';
        }
        
        wrapper.style.transform = `translateX(${translateX}%)`;
        
        // 更新活跃状态
        pages.forEach((page, i) => {
            page.classList.toggle('active', i === index);
        });
        
        // 更新圆点状态
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    // 英雄页面点击事件（左半区向左切换，右半区向右切换）
    function handlePageClick(e) {
        // 获取点击位置的x坐标相对于容器的位置
        const rect = container.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const containerWidth = rect.width;
        const clickPosition = clickX / containerWidth; // 0到1之间的值
        
        // 如果点击在左半区（0到0.5），向左切换（上一页）
        if (clickPosition < 0.5) {
            currentIndex = currentIndex > 0 ? currentIndex - 1 : pages.length - 1;
        } 
        // 如果点击在右半区（0.5到1），向右切换（下一页）
        else {
            currentIndex = currentIndex < pages.length - 1 ? currentIndex + 1 : 0;
        }
        
        updatePagePosition(currentIndex, true, false);
    }
    
    // 圆点点击事件（允许自由切换到任何页面）
    function handleDotClick(e) {
        const clickedDot = e.target;
        const targetIndex = parseInt(clickedDot.dataset.page);
        
        // 允许自由切换到任何页面
        if (!isNaN(targetIndex)) {
            // 防止快速连续点击造成动画冲突
            if (wrapper.style.transition !== 'none') {
                // 立即停止当前动画
                const currentTransform = getComputedStyle(wrapper).transform;
                wrapper.style.transition = 'none';
                wrapper.style.transform = currentTransform;
                
                // 强制重绘
                wrapper.offsetHeight;
            }
            
            currentIndex = targetIndex;
            updatePagePosition(currentIndex, true, true); // 传入isDotClick=true
        }
    }
    
    // 绑定事件
    container.addEventListener('click', handlePageClick);
    
    // 圆点点击事件
    dots.forEach(dot => {
        dot.addEventListener('click', handleDotClick);
    });
    
    // 设置初始样式
    container.style.userSelect = 'none';
    container.style.cursor = 'pointer';
    
    // 初始化第一页
    updatePagePosition(0, false);
    
    // 键盘支持（仅允许切换到相邻页面）
    document.addEventListener('keydown', function(e) {
        if (!container.matches(':hover')) return;
        
        if (e.key === 'ArrowLeft') {
            // 向左箭头（向后切换一页）
            currentIndex = currentIndex < pages.length - 1 ? currentIndex + 1 : 0;
            updatePagePosition(currentIndex);
        } else if (e.key === 'ArrowRight') {
            // 向右箭头（向前切换一页）
            currentIndex = currentIndex > 0 ? currentIndex - 1 : pages.length - 1;
            updatePagePosition(currentIndex);
        }
    });
}

document.addEventListener('DOMContentLoaded', initWaferTestHeroPagesDragSlide);

// 可靠性实验页面英雄页面点击切换功能（适配7页，动态计算步进）
function initReliabilityHeroPagesDragSlide() {
    const reliabilitySection = document.querySelector('#reliability-test');
    if (!reliabilitySection) return;

    const container = reliabilitySection.querySelector('.hero-pages-container');
    const wrapper = reliabilitySection.querySelector('.hero-pages-wrapper');
    const pages = reliabilitySection.querySelectorAll('.hero-page');
    const dots = reliabilitySection.querySelectorAll('.hero-dot');

    if (!container || !wrapper || pages.length === 0) {
        return;
    }

    let currentIndex = 0;

    // 根据页数动态设置宽度（与CSS覆盖一致，双重保障）
    wrapper.style.width = `${pages.length * 100}%`;
    const pageWidthPercent = 100 / pages.length;
    pages.forEach(page => {
        page.style.width = `${pageWidthPercent}%`;
    });

    // 更新页面位置和圆点状态（动态步进）
    function updatePagePosition(index, animate = true, isDotClick = false) {
        const step = 100 / pages.length;
        const translateX = -index * step;

        if (animate) {
            if (isDotClick) {
                wrapper.style.transition = 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            } else {
                wrapper.style.transition = 'transform 0.3s ease';
            }
        } else {
            wrapper.style.transition = 'none';
        }

        wrapper.style.transform = `translateX(${translateX}%)`;

        pages.forEach((page, i) => {
            page.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    function handlePageClick(e) {
        const rect = container.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const containerWidth = rect.width;
        const clickPosition = clickX / containerWidth;

        if (clickPosition < 0.5) {
            currentIndex = currentIndex > 0 ? currentIndex - 1 : pages.length - 1;
        } else {
            currentIndex = currentIndex < pages.length - 1 ? currentIndex + 1 : 0;
        }
        updatePagePosition(currentIndex, true, false);
    }

    function handleDotClick(e) {
        const clickedDot = e.target;
        const targetIndex = parseInt(clickedDot.dataset.page);
        if (!isNaN(targetIndex)) {
            if (wrapper.style.transition !== 'none') {
                const currentTransform = getComputedStyle(wrapper).transform;
                wrapper.style.transition = 'none';
                wrapper.style.transform = currentTransform;
                wrapper.offsetHeight;
            }
            currentIndex = targetIndex;
            updatePagePosition(currentIndex, true, true);
        }
    }

    container.addEventListener('click', handlePageClick);
    dots.forEach(dot => {
        dot.addEventListener('click', handleDotClick);
    });

    container.style.userSelect = 'none';
    container.style.cursor = 'pointer';

    updatePagePosition(0, false);

    document.addEventListener('keydown', function(e) {
        if (!container.matches(':hover')) return;
        if (e.key === 'ArrowLeft') {
            currentIndex = currentIndex < pages.length - 1 ? currentIndex + 1 : 0;
            updatePagePosition(currentIndex);
        } else if (e.key === 'ArrowRight') {
            currentIndex = currentIndex > 0 ? currentIndex - 1 : pages.length - 1;
            updatePagePosition(currentIndex);
        }
    });
}

// 在页面加载完成后初始化可靠性实验英雄页面交互
document.addEventListener('DOMContentLoaded', initReliabilityHeroPagesDragSlide);

// Careers Talent Philosophy desktop full-width toggle
(function () {
  function togglePhilosophyFullWidth() {
    var row = document.querySelector('.philosophy-full-width-row');
    if (!row) {
      console.log('Philosophy row not found');
      return;
    }
    var isDesktop = window.innerWidth >= 1024;
    console.log('Window width:', window.innerWidth, 'Is desktop:', isDesktop);
    if (isDesktop) {
      row.classList.add('fs-active');
      console.log('Added fs-active class');
    } else {
      row.classList.remove('fs-active');
      console.log('Removed fs-active class');
    }
  }
  
  // 确保DOM加载完成后执行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', togglePhilosophyFullWidth);
  } else {
    // DOM已经加载完成，立即执行
    togglePhilosophyFullWidth();
  }
  
  // 监听窗口尺寸变化
  window.addEventListener('resize', togglePhilosophyFullWidth);
})();